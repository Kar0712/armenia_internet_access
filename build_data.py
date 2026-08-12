import csv
import json
from collections import defaultdict
from pathlib import Path

base = Path(r"D:\Karen work\Python\Lessons\Internet speed\output")
root = Path(__file__).resolve().parents[1]
out = root / "public" / "internet-data.json"
out.parent.mkdir(exist_ok=True)

state = json.load((base / "processing_state.json").open(encoding="utf-8"))
latest_period = state.get("latest_available")
fixed = json.load((base / "armenia_internet_latest_fixed.geojson").open(encoding="utf-8"))
mobile = json.load((base / "armenia_internet_latest_mobile.geojson").open(encoding="utf-8"))

marz_fallbacks = {"Yerevan": "Երևան"}
name_fallbacks = {"Malatia-Sebastia": "Մալաթիա-Սեբաստիա"}


def clean_arm(value, english=None, fallback="Չնշված"):
    if english in name_fallbacks and (not value or value == english or "??" in value):
        return name_fallbacks[english]
    if value and "??" not in value:
        return value
    if english in marz_fallbacks:
        return marz_fallbacks[english]
    return fallback

all_coords = []


def walk_coords(geom):
    if not geom:
        return
    coords = geom.get("coordinates") or []
    if geom.get("type") == "Polygon":
        polys = [coords]
    elif geom.get("type") == "MultiPolygon":
        polys = coords
    else:
        polys = []
    for poly in polys:
        for ring in poly:
            for lon, lat, *_ in ring:
                all_coords.append((lon, lat))


for fc in [fixed, mobile]:
    for feature in fc["features"]:
        walk_coords(feature.get("geometry"))

minlon, maxlon = min(x for x, _ in all_coords), max(x for x, _ in all_coords)
minlat, maxlat = min(y for _, y in all_coords), max(y for _, y in all_coords)
width, height, pad = 900, 700, 18
scale = min((width - 2 * pad) / (maxlon - minlon), (height - 2 * pad) / (maxlat - minlat))
xoff = (width - (maxlon - minlon) * scale) / 2
yoff = (height - (maxlat - minlat) * scale) / 2


def project(point):
    lon, lat = point[0], point[1]
    return (xoff + (lon - minlon) * scale, height - (yoff + (lat - minlat) * scale))


def radial_simplify(points, tolerance=0.9):
    if len(points) <= 4:
        return points
    result = [points[0]]
    last = points[0]
    for point in points[1:-1]:
        if (point[0] - last[0]) ** 2 + (point[1] - last[1]) ** 2 >= tolerance * tolerance:
            result.append(point)
            last = point
    result.append(points[-1])
    return result


def path_for_geom(geom):
    if not geom:
        return ""
    coords = geom.get("coordinates") or []
    if geom.get("type") == "Polygon":
        polys = [coords]
    elif geom.get("type") == "MultiPolygon":
        polys = coords
    else:
        polys = []
    paths = []
    for poly in polys:
        for ring in poly[:1]:
            points = radial_simplify([project(point) for point in ring])
            if len(points) >= 3:
                paths.append(
                    f"M {points[0][0]:.1f} {points[0][1]:.1f} "
                    + " ".join(f"L {x:.1f} {y:.1f}" for x, y in points[1:])
                    + " Z"
                )
    return " ".join(paths)


def metric_props(props):
    def number(key):
        try:
            return round(float(props.get(key)), 2)
        except Exception:
            return None

    def integer(key):
        try:
            return int(float(props.get(key)))
        except Exception:
            return 0

    return {
        "download": number("download_mbps"),
        "upload": number("upload_mbps"),
        "latency": number("latency_ms"),
        "tests": integer("tests"),
        "tiles": integer("tile_count"),
        "quality": props.get("data_quality") or "",
        "period": props.get("period") or latest_period,
    }


settlements = {}
for service, fc in [("fixed", fixed), ("mobile", mobile)]:
    for feature in fc["features"]:
        props = feature.get("properties") or {}
        sid = props.get("settlement_id") or props.get("record_key") or f"{service}-{len(settlements)}"
        name = clean_arm(props.get("name_arm"), props.get("name_eng"), "Անանուն բնակավայր")
        item = settlements.setdefault(
            sid,
            {
                "id": sid,
                "name": name,
                "nameEng": props.get("name_eng") or "",
                "marz": clean_arm(props.get("marz_arm"), props.get("marz_eng")),
                "marzEng": props.get("marz_eng") or "",
                "path": path_for_geom(feature.get("geometry")),
                "metrics": {},
            },
        )
        item["metrics"][service] = metric_props(props)

rows = list(csv.DictReader((base / "armenia_internet_settlement_history.csv").open(encoding="utf-8-sig")))


def period_key(period):
    return (int(period.split()[0]), int(period.split("Q")[1]))


periods = sorted({row["period"] for row in rows}, key=period_key)
services = sorted({row["service"] for row in rows})
marzes = sorted({clean_arm(row.get("marz_arm"), row.get("marz_eng")) for row in rows})


def weighted(records):
    records = list(records)
    total_weight = sum(max(float(row.get("tests") or 0), 1) for row in records)
    if not records or not total_weight:
        return {"download": 0, "upload": 0, "latency": 0, "tests": 0, "count": 0}
    return {
        "download": round(sum(float(row["download_mbps"] or 0) * max(float(row.get("tests") or 0), 1) for row in records) / total_weight, 2),
        "upload": round(sum(float(row["upload_mbps"] or 0) * max(float(row.get("tests") or 0), 1) for row in records) / total_weight, 2),
        "latency": round(sum(float(row["latency_ms"] or 0) * max(float(row.get("tests") or 0), 1) for row in records) / total_weight, 2),
        "tests": int(sum(float(row.get("tests") or 0) for row in records)),
        "count": len({row["settlement_id"] for row in records}),
    }


by_period_service = defaultdict(list)
by_marz_service = defaultdict(list)
by_settlement_period_service = defaultdict(list)
for row in rows:
    by_period_service[(row["period"], row["service"])].append(row)
    by_settlement_period_service[(row["settlement_id"], row["period"], row["service"])].append(row)
    if row["period"] == latest_period:
        by_marz_service[(clean_arm(row.get("marz_arm"), row.get("marz_eng")), row["service"])].append(row)

series = [{"period": period, **{service: weighted(by_period_service[(period, service)]) for service in services}} for period in periods]
marz_stats = [{"marz": marz, **{service: weighted(by_marz_service[(marz, service)]) for service in services}} for marz in marzes]

items = list(settlements.values())
for item in items:
    item["history"] = {}
    for period in periods:
        period_metrics = {}
        for service in services:
            summary = weighted(by_settlement_period_service[(item["id"], period, service)])
            if summary["count"] or summary["tests"]:
                period_metrics[service] = summary
        if period_metrics:
            item["history"][period] = period_metrics
    metric_values = [metric for metric in item["metrics"].values() if metric.get("download") is not None]
    item["bestDownload"] = max((metric["download"] for metric in metric_values), default=0)
    item["totalTests"] = sum(metric.get("tests", 0) for metric in metric_values)
items.sort(key=lambda item: str(item.get("name") or ""))

payload = {
    "meta": {
        "latestPeriod": latest_period,
        "runAt": state.get("run_at"),
        "rows": len(rows),
        "settlements": len(items),
        "periods": periods,
        "services": services,
        "marzes": marzes,
        "svg": {"width": width, "height": height},
    },
    "settlements": items,
    "series": series,
    "marzStats": marz_stats,
}

out.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")

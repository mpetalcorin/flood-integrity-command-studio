import csv
import re
import time
import requests
from bs4 import BeautifulSoup
from pathlib import Path

OUT = Path("data/flood_control_projects_registry.csv")

HEADERS = {
    "User-Agent": "Mozilla/5.0"
}

SOURCES = [
    {
        "name": "Sumbong sa Pangulo",
        "url": "https://sumbongsapangulo.ph/"
    },
    {
        "name": "BetterGov Flood Control Projects",
        "url": "https://bettergov.ph/flood-control-projects"
    },
    {
        "name": "DPWH Transparency Portal",
        "url": "https://transparency.dpwh.gov.ph/"
    }
]

def money_to_float(x):
    if not x:
        return ""
    x = re.sub(r"[^\d.]", "", x)
    return x or ""

def google_maps_url(lat, lng):
    if lat and lng:
        return f"https://www.google.com/maps?q={lat},{lng}"
    return ""

def parse_sumbong():
    url = "https://sumbongsapangulo.ph/"
    html = requests.get(url, headers=HEADERS, timeout=30).text
    soup = BeautifulSoup(html, "html.parser")
    text = soup.get_text("\n")

    blocks = re.split(r"\n\s*#\s+", text)
    rows = []

    for block in blocks:
        if "Contractor:" not in block or "Contract Cost:" not in block:
            continue

        lines = [x.strip() for x in block.splitlines() if x.strip()]
        project = lines[0].strip()

        contractor = ""
        cost = ""
        location = ""
        region = ""
        work_type = ""
        funding_year = ""
        completion_date = ""

        for i, line in enumerate(lines):
            if line == "Contractor:" and i + 1 < len(lines):
                contractor = lines[i + 1]
            if line == "Contract Cost:" and i + 1 < len(lines):
                cost = money_to_float(lines[i + 1])
            if re.search(r"\([0-9.\-]+\s*,\s*[0-9.\-]+\)", line):
                location = line
            if line.startswith("Region ") or line in ["National Capital Region", "BARMM", "CAR", "NIR"]:
                region = line
            if line.startswith("FY "):
                funding_year = line.replace("FY ", "")
            if "Construction" in line or "Rehabilitation" in line or "Repair" in line or "Upgrading" in line:
                if line != project and len(line) < 120:
                    work_type = line

        coord = re.search(r"\(([0-9.\-]+)\s*,\s*([0-9.\-]+)\)", location)
        lat, lng = ("", "")
        if coord:
            lat, lng = coord.group(1), coord.group(2)

        province_city = re.sub(r"\s*\([0-9.\-]+\s*,\s*[0-9.\-]+\)", "", location).strip()

        rows.append({
            "source": "Sumbong sa Pangulo",
            "project_id": "",
            "project_description": project,
            "region": region,
            "province_city": province_city,
            "municipality_barangay": "",
            "type_of_work": work_type,
            "funding_year": funding_year,
            "contractor": contractor,
            "contract_cost_php": cost,
            "completion_date": completion_date,
            "latitude": lat,
            "longitude": lng,
            "google_maps_url": google_maps_url(lat, lng),
            "audit_status": "",
            "complaint_status": "",
            "evidence_score": "",
            "risk_score": "",
            "notes": ""
        })

    return rows

def main():
    rows = []
    try:
        rows.extend(parse_sumbong())
    except Exception as e:
        print("Could not parse Sumbong:", e)

    OUT.parent.mkdir(exist_ok=True)

    fields = [
        "source",
        "project_id",
        "project_description",
        "region",
        "province_city",
        "municipality_barangay",
        "type_of_work",
        "funding_year",
        "contractor",
        "contract_cost_php",
        "completion_date",
        "latitude",
        "longitude",
        "google_maps_url",
        "audit_status",
        "complaint_status",
        "evidence_score",
        "risk_score",
        "notes"
    ]

    with OUT.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(rows)

    print(f"Saved {len(rows)} records to {OUT}")

if __name__ == "__main__":
    main()

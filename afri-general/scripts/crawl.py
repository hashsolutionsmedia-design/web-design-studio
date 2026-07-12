#!/usr/bin/env python3
"""Crawl afrigeneral.com WooCommerce Store API -> catalog.json + images."""
import json, os, re, sys, html as htmllib
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE = "https://afrigeneral.com/wp-json/wc/store/v1"
OUT = os.path.dirname(os.path.abspath(__file__)) + "/crawl"
IMG_DIR = OUT + "/images"
os.makedirs(IMG_DIR, exist_ok=True)

S = requests.Session()
S.verify = "/root/.ccr/ca-bundle.crt"
S.headers["User-Agent"] = "Mozilla/5.0 (compatible; site-rebuild-crawler)"

ALCOHOL_CAT_SLUGS = {"liquore", "liquor", "liqueur", "alcohol", "wines-spirits"}
ALCOHOL_KEYWORDS = re.compile(
    r"\b(whisky|whiskey|vodka|amarula|gin|rum|tequila|brandy|cognac|liqueur|"
    r"wine|beer|champagne|baileys|smirnoff|jack daniels|johnnie walker|"
    r"chivas|absolut|heineken|martini|campari|jameson|hennessy)\b", re.I)

def fetch_all(endpoint):
    items, page = [], 1
    while True:
        r = S.get(f"{BASE}/{endpoint}", params={"per_page": 100, "page": page}, timeout=60)
        r.raise_for_status()
        batch = r.json()
        if not batch:
            break
        items.extend(batch)
        if len(batch) < 100:
            break
        page += 1
    return items

def strip_html(s):
    if not s:
        return ""
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"</(p|div|li|h[1-6])>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = htmllib.unescape(s)
    s = re.sub(r"\r", "", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()

def money(prices):
    unit = prices.get("currency_minor_unit", 2)
    def cv(v):
        try:
            return round(int(v) / (10 ** unit), 2)
        except (TypeError, ValueError):
            return None
    return cv(prices.get("price")), cv(prices.get("regular_price")), cv(prices.get("sale_price"))

print("Fetching categories...", flush=True)
cats = fetch_all("products/categories")
print(f"  {len(cats)} categories", flush=True)

print("Fetching products...", flush=True)
prods = fetch_all("products")
print(f"  {len(prods)} products", flush=True)

excluded, carried = [], []
for p in prods:
    cat_slugs = {c["slug"] for c in p.get("categories", [])}
    name = htmllib.unescape(p["name"])
    if cat_slugs & ALCOHOL_CAT_SLUGS or ALCOHOL_KEYWORDS.search(name):
        excluded.append({"name": name, "slug": p["slug"], "cats": sorted(cat_slugs)})
        continue
    price, regular, sale = money(p.get("prices", {}))
    on_sale = bool(p.get("on_sale")) and sale is not None and regular is not None and sale < regular
    images = p.get("images") or []
    carried.append({
        "id": p["id"],
        "slug": p["slug"],
        "name": name,
        "sku": p.get("sku") or None,
        "price": price,
        "regularPrice": regular if on_sale else None,
        "currency": p.get("prices", {}).get("currency_code", "USD"),
        "shortDescription": strip_html(p.get("short_description", "")),
        "description": strip_html(p.get("description", "")),
        "categories": [{"id": c["id"], "name": htmllib.unescape(c["name"]), "slug": c["slug"]}
                       for c in p.get("categories", [])],
        "imageRemote": images[0]["src"] if images else None,
        "galleryRemote": [im["src"] for im in images[1:4]],
        "inStock": p.get("is_in_stock", True),
        "placeholder": False,
    })

# exclude alcohol categories from the category list too
alcohol_cat_ids = {c["id"] for c in cats if c["slug"] in ALCOHOL_CAT_SLUGS}
cats_out = [{
    "id": c["id"], "name": htmllib.unescape(c["name"]), "slug": c["slug"],
    "parent": c.get("parent", 0), "count": c.get("count", 0),
    "imageRemote": (c.get("image") or {}).get("src") if c.get("image") else None,
} for c in cats if c["id"] not in alcohol_cat_ids]

# download images (main + gallery) named by product slug
def dl(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return True
    try:
        r = S.get(url, timeout=90)
        r.raise_for_status()
        with open(dest, "wb") as f:
            f.write(r.content)
        return True
    except Exception as e:
        print(f"  IMG FAIL {url}: {e}", flush=True)
        return False

jobs = []
for pr in carried:
    if pr["imageRemote"]:
        ext = os.path.splitext(pr["imageRemote"].split("?")[0])[1] or ".jpg"
        pr["image"] = f"/products/{pr['slug']}{ext}"
        jobs.append((pr["imageRemote"], IMG_DIR + f"/{pr['slug']}{ext}"))
    else:
        pr["image"] = None
    pr["gallery"] = []
    for i, g in enumerate(pr["galleryRemote"]):
        ext = os.path.splitext(g.split("?")[0])[1] or ".jpg"
        pr["gallery"].append(f"/products/{pr['slug']}-g{i+1}{ext}")
        jobs.append((g, IMG_DIR + f"/{pr['slug']}-g{i+1}{ext}"))
for c in cats_out:
    if c["imageRemote"]:
        ext = os.path.splitext(c["imageRemote"].split("?")[0])[1] or ".jpg"
        c["image"] = f"/categories/{c['slug']}{ext}"
        os.makedirs(IMG_DIR + "/categories", exist_ok=True)
        jobs.append((c["imageRemote"], IMG_DIR + f"/categories/{c['slug']}{ext}"))
    else:
        c["image"] = None

print(f"Downloading {len(jobs)} images...", flush=True)
ok = fail = 0
with ThreadPoolExecutor(max_workers=8) as ex:
    futs = {ex.submit(dl, u, d): u for u, d in jobs}
    for f in as_completed(futs):
        ok += 1 if f.result() else 0
print(f"  {ok}/{len(jobs)} images downloaded", flush=True)

catalog = {"generatedAt": "2026-07-12", "source": "afrigeneral.com wc/store/v1",
           "currency": "USD", "categories": cats_out, "products": carried}
with open(OUT + "/catalog.json", "w") as f:
    json.dump(catalog, f, indent=1, ensure_ascii=False)

summary = {
    "productsFound": len(prods), "carried": len(carried), "excludedAlcohol": len(excluded),
    "excludedList": excluded, "categories": len(cats_out),
    "imagesRequested": len(jobs), "imagesOk": ok,
    "missingPrice": [p["slug"] for p in carried if p["price"] in (None, 0)],
    "missingImage": [p["slug"] for p in carried if not p["image"]],
    "missingDescription": [p["slug"] for p in carried if not p["description"] and not p["shortDescription"]],
}
with open(OUT + "/crawl-summary.json", "w") as f:
    json.dump(summary, f, indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in summary.items() if not isinstance(v, list)}, indent=1))
print("Excluded:", [e["name"] for e in excluded])

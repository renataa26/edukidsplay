# -*- coding: utf-8 -*-
"""Replace selected photos with better Commons search hits.

Usage: python -u scripts/fix_photos.py <cat>/<id>=<search terms>[;...] ...
"""
import importlib.util
import json
import os
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("fp", os.path.join(ROOT, "scripts", "fetch_photos.py"))
fp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fp)
OUT = fp.OUT

# curated replacements: "cat/id" -> list of Commons search terms
REPLACE = {
    "animals/turtle": ["red-eared slider full body", "Greek tortoise walking", "horsefield tortoise"],
    "vegetables/carrot": ["Daucus carota roots", "carrot vegetable on wooden table", "carrots"],
    "vegetables/cassava": ["Manihot esculenta roots", "cassava pile", "singkong"],
    "transport/delman": ["andong horse cart Jogja", "delman horse", "sado horse carriage Indonesia"],
    "transport/boat": ["fishing boat on beach", "rowboat lake", "wooden boat"],
    "transport/bus": ["Setra bus Germany", "city bus stop", "double decker bus London"],
    "transport/hotair": ["hot air balloon sky", "hot air balloon blue sky", "balloon fiesta"],
    "transport/car": ["Volkswagen Beetle white", "compact car city", "sedan silver"],
    "animals/monkey": ["long-tailed macaque", "macaca fascicularis", "barbary macaque"],
    "vegetables/corn": ["corn cob peeled", "sweet corn ears", "zea mays cob"],
}}


def main():
    cred_path = os.path.join(OUT, "credits.json")
    credits = json.load(open(cred_path, encoding="utf-8")) if os.path.exists(cred_path) else {}
    targets = sys.argv[1:] or list(REPLACE.keys())
    for key in targets:
        cat, iid = key.split("/")
        terms = REPLACE[key]
        d = os.path.join(OUT, cat)
        os.makedirs(d, exist_ok=True)
        hit = None
        for term in terms:
            hit = fp.search_file(term)
            if hit:
                break
            time.sleep(2)
        if not hit:
            print(f"MISS {key}", flush=True)
            continue
        dest = os.path.join(d, iid + ".jpg")
        ok = False
        for attempt in range(2):
            try:
                data = fp.fetch(hit["url"], tries=2)
                fp.make_square_jpg(data, dest)
                ok = True
                break
            except Exception as e:
                print(f"  dl retry {key}: {repr(e)[:80]}", flush=True)
                time.sleep(6)
        if not ok:
            print(f"DLFAIL {key}", flush=True)
            continue
        credits[key] = {"file": hit["title"], "license": hit["license"], "artist": hit["artist"], "source": hit["desc_url"]}
        ph = os.path.join(d, iid + ".svg")
        if os.path.exists(ph):
            os.remove(ph)
        print(f"OK   {key} <- {hit['title']} [{hit['license']}]", flush=True)
        time.sleep(1.5)
    json.dump(credits, open(cred_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("saved credits:", len(credits))


if __name__ == "__main__":
    main()

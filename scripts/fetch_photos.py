# -*- coding: utf-8 -*-
"""Fetch real photos for EduKids Play learning cards from Wikimedia.

Primary source : lead image of the English Wikipedia article (REST summary API).
Fallback       : Wikimedia Commons file search (imageinfo, 640px thumb).
Output         : public/images/<category>/<id>.jpg (640x640 cover crop)
                 public/images/credits.json (file, license, source per id)

Run:  python -u scripts/fetch_photos.py [category ...]
"""
import io
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
UA = "EduKidsPlay/1.0 (local educational app)"
SIZE = 640

sys.stdout.reconfigure(encoding="utf-8")

# id -> en.wikipedia article title (lead image is usually a clean, recognizable photo)
WIKI = {
    "animals": {
        "cat": "Cat", "dog": "Dog", "cow": "Cattle", "chicken": "Chicken", "duck": "Duck",
        "goat": "Goat", "horse": "Horse", "bird": "Bird", "elephant": "Elephant", "lion": "Lion",
        "tiger": "Tiger", "monkey": "Monkey", "rabbit": "Rabbit", "giraffe": "Giraffe", "zebra": "Zebra",
        "panda": "Giant panda", "frog": "Frog", "fish": "Goldfish", "turtle": "Turtle",
        "butterfly": "Butterfly", "penguin": "Penguin", "bee": "Honey bee",
        # tambahan batch 2
        "sheep": "Sheep", "pig": "Pig", "duck2": "Goose", "rooster": "Rooster",
        "mouse": "House mouse", "squirrel": "Squirrel", "deer": "Deer", "camel": "Dromedary",
        "donkey": "Donkey", "bear": "Brown bear", "wolf": "Wolf", "fox": "Red fox",
        "hippo": "Hippopotamus", "rhino": "Rhinoceros", "buffalo": "Water buffalo",
        "crocodile": "Crocodile", "snake": "Snake", "lizard": "Lizard", "shark": "Shark",
        "octopus": "Octopus", "crab": "Crab", "shrimp": "Shrimp", "squid": "Squid",
        "jellyfish": "Jellyfish", "starfish": "Starfish", "whale": "Whale", "dolphin": "Dolphin",
        "seal": "Pinniped", "ostrich": "Common ostrich", "eagle": "Eagle", "owl": "Owl",
        "parrot": "Parrot", "peacock": "Asian peafowl", "bat": "Bat", "snail": "Snail",
        "ant": "Ant", "spider": "Spider", "mosquito": "Mosquito", "dragonfly": "Dragonfly",
        "grasshopper": "Grasshopper", "beetle": "Beetle", "hamster": "Golden hamster",
        "ferret": "Ferret", "hedgehog": "Hedgehog", "raccoon": "Raccoon", "sloth": "Sloth",
        "koala": "Koala", "kangaroo": "Kangaroo", "chimpanzee": "Chimpanzee", "gorilla": "Gorilla",
        "orangutan": "Orangutan", "hyena": "Hyena", "cheetah": "Cheetah", "leopard": "Leopard",
        "panther": "Leopard", "bison": "Bison", "yak": "Yak", "llama": "Llama", "alpaca": "Alpaca",
        "goose": "Goose", "turkey": "Turkey", "peacock2": "Asian peafowl", "flamingo": "Flamingo",
        "stork": "Stork", "heron": "Heron", "swan": "Swan", "dove": "Domestic pigeon",
        "sparrow": "Sparrow", "woodpecker": "Woodpecker", "frog2": "Frog", "toad": "Toad",
        "salamander": "Salamander", "newt": "Newt", "chameleon": "Chameleon",
        "gecko": "Gecko", "iguana": "Iguana", "cobra": "Indian cobra", "alligator": "Alligator",
    },
    "vegetables": {
        "carrot": "Carrot", "broccoli": "Broccoli", "spinach": "Spinach", "tomat": "Tomato",
        "potato": "Potato", "corn": "Maize", "eggplant": "Eggplant", "cucumber": "Cucumber",
        "cabbage": "Cabbage", "pumpkin": "Pumpkin", "kangkung": "Ipomoea aquatica", "sawi": "Bok choy",
        "cauliflower": "Cauliflower", "paprika": "Bell pepper", "onion": "Onion", "mushroom": "Mushroom",
        "beans": "Green bean", "lettuce": "Lettuce", "bittergourd": "Bitter melon", "cassava": "Cassava",
    },
    "transport": {
        "car": "Car", "bus": "Bus", "motorcycle": "Motorcycle", "bicycle": "Bicycle", "train": "Train",
        "truck": "Truck", "ambulance": "Ambulance", "plane": "Airliner", "helicopter": "Helicopter",
        "ship": "Cruise ship", "boat": "Sailboat", "submarine": "Submarine", "police": "Police car",
        "firetruck": "Fire engine", "bajaj": "Auto rickshaw", "delman": "Horse-drawn vehicle",
        "tractor": "Tractor", "hotair": "Hot air balloon", "rocket": "Rocket", "ferry": "Ferry",
        "jetski": "Jet ski", "canoe": "Canoe",
    },
    "seasons": {
        "hujan": "Rain", "kemarau": "Drought", "semi": "Spring (season)", "panas": "Summer",
        "gugur": "Autumn", "dingin": "Winter", "banjir": "Flood", "angin": "Wind",
    },
    "objects": {
        "book": "Book", "pencil": "Pencil", "ruler": "Ruler", "scissors": "Scissors", "glue": "Glue stick",
        "backpack": "Backpack", "shoes": "Sneakers", "hat": "Baseball cap", "umbrella": "Umbrella",
        "clock": "Alarm clock", "key": "Key (lock)", "spoon": "Spoon", "fork": "Fork",
        "plate": "Plate (dishware)", "cup": "Mug", "lamp": "Table lamp", "phone": "Smartphone",
        "tv": "Television set", "computer": "Laptop", "ball": "Football", "guitar": "Classical guitar",
        "drum": "Drum", "piano": "Piano", "balloon": "Balloon", "kite": "Kite",
        "teddy": "Teddy bear", "blocks": "Toy block", "crayon": "Crayon", "paintbrush": "Paintbrush",
        "paper": "Paper",
    },
}

# Commons search fallback: id -> search terms (first good hit wins)
WANTED = {
    "animals": {
        "cat": ["Siam lilacpoint cat"], "dog": ["golden retriever dog"], "cow": ["Holstein cow"],
        "chicken": ["hen chicken"], "duck": ["mallard duck"], "goat": ["domestic goat"],
        "horse": ["horse mare"], "bird": ["european robin"], "elephant": ["african elephant"],
        "lion": ["male lion"], "tiger": ["bengal tiger"], "monkey": ["crab-eating macaque"],
        "rabbit": ["domestic rabbit"], "giraffe": ["giraffe"], "zebra": ["plains zebra"],
        "panda": ["giant panda"], "frog": ["green tree frog"], "fish": ["goldfish"],
        "turtle": ["red-eared slider"], "butterfly": ["monarch butterfly"], "penguin": ["emperor penguin"],
        "bee": ["honey bee flower"],
        # batch 3: melengkapi semua hewan agar punya foto asli
        "sheep": ["domestic sheep"], "pig": ["domestic pig"], "duck2": ["domestic goose"],
        "rooster": ["rooster crowing"], "mouse": ["house mouse"], "squirrel": ["red squirrel"],
        "deer": ["red deer"], "camel": ["dromedary camel"], "donkey": ["donkey"],
        "bear": ["brown bear"], "wolf": ["gray wolf"], "fox": ["red fox"],
        "hippo": ["hippopotamus"], "rhino": ["white rhinoceros"], "buffalo": ["water buffalo"],
        "crocodile": ["nile crocodile"], "snake": ["grass snake"], "lizard": ["common lizard"],
        "shark": ["great white shark"], "octopus": ["common octopus"], "crab": ["red crab"],
        "shrimp": ["shrimp"], "squid": ["squid"], "jellyfish": ["jellyfish"],
        "starfish": ["starfish"], "whale": ["humpback whale"], "dolphin": ["bottlenose dolphin"],
        "seal": ["harbor seal"], "ostrich": ["ostrich"], "eagle": ["golden eagle"],
        "owl": ["eagle owl"], "parrot": ["budgerigar"], "peacock": ["peacock"],
        "bat": ["fruit bat"], "snail": ["garden snail"], "ant": ["black ant"],
        "spider": ["garden spider"], "mosquito": ["mosquito"], "dragonfly": ["dragonfly"],
        "grasshopper": ["grasshopper"], "beetle": ["beetle"], "hamster": ["golden hamster"],
        "ferret": ["ferret"], "hedgehog": ["hedgehog"], "raccoon": ["raccoon"],
        "sloth": ["sloth"], "koala": ["koala"], "kangaroo": ["red kangaroo"],
        "chimpanzee": ["chimpanzee"], "gorilla": ["gorilla"], "orangutan": ["orangutan"],
        "hyena": ["spotted hyena"], "cheetah": ["cheetah"], "leopard": ["leopard"],
        "panther": ["black panther"], "bison": ["american bison"], "yak": ["yak"],
        "llama": ["llama"], "alpaca": ["alpaca"], "goose": ["goose"],
        "turkey": ["turkey"], "peacock2": ["blue peacock"], "flamingo": ["flamingo"],
        "stork": ["white stork"], "heron": ["grey heron"], "swan": ["mute swan"],
        "dove": ["dove"], "sparrow": ["house sparrow"], "woodpecker": ["woodpecker"],
        "frog2": ["green frog"], "toad": ["common toad"], "salamander": ["salamander"],
        "newt": ["newt"], "chameleon": ["chameleon"], "gecko": ["gecko"],
        "iguana": ["iguana"], "cobra": ["indian cobra"], "alligator": ["american alligator"],
    },
    "vegetables": {
        "carrot": ["carrots"], "broccoli": ["broccoli"], "spinach": ["spinach leaves"],
        "tomat": ["tomatoes"], "potato": ["potatoes"], "corn": ["corn cob"], "eggplant": ["eggplants"],
        "cucumber": ["cucumbers"], "cabbage": ["cabbage head"], "pumpkin": ["pumpkin"],
        "kangkung": ["water spinach"], "sawi": ["bok choy"], "cauliflower": ["cauliflower"],
        "paprika": ["red bell pepper"], "onion": ["onions"], "mushroom": ["white mushrooms"],
        "beans": ["green beans"], "lettuce": ["lettuce head"], "bittergourd": ["bitter melon"],
        "cassava": ["cassava roots"],
    },
    "transport": {
        "car": ["sedan car"], "bus": ["city bus"], "motorcycle": ["motorcycle"], "bicycle": ["bicycle"],
        "train": ["passenger train"], "truck": ["truck"], "ambulance": ["ambulance"],
        "plane": ["airliner"], "helicopter": ["helicopter"], "ship": ["cruise ship"],
        "boat": ["sailboat"], "submarine": ["submarine"], "police": ["police car"],
        "firetruck": ["fire engine"], "bajaj": ["auto rickshaw"], "delman": ["horse carriage"],
        "tractor": ["tractor"], "hotair": ["hot air balloon"], "rocket": ["rocket launch"],
        "ferry": ["ferry boat"], "jetski": ["jet ski"], "canoe": ["canoe"],
    },
    "seasons": {
        "hujan": ["rain raindrops"], "kemarau": ["drought cracked earth"], "semi": ["spring flowers blossom"],
        "panas": ["summer beach sun"], "gugur": ["autumn leaves"], "dingin": ["winter snow"],
        "banjir": ["flood street"], "angin": ["windy tree"],
    },
    "objects": {
        "book": ["open book"], "pencil": ["wooden pencil"], "ruler": ["ruler"], "scissors": ["scissors"],
        "glue": ["glue stick"], "backpack": ["school backpack"], "shoes": ["sneakers"], "hat": ["baseball cap"],
        "umbrella": ["umbrella"], "clock": ["alarm clock"], "key": ["door key"], "spoon": ["spoon"],
        "fork": ["fork cutlery"], "plate": ["dinner plate"], "cup": ["coffee mug"], "lamp": ["table lamp"],
        "phone": ["smartphone"], "tv": ["flat screen television"], "computer": ["laptop computer"],
        "ball": ["soccer ball"], "guitar": ["acoustic guitar"], "drum": ["snare drum"], "piano": ["upright piano"],
        "balloon": ["party balloon"], "kite": ["kite flying"], "teddy": ["teddy bear"], "blocks": ["wooden toy blocks"],
        "crayon": ["crayons"], "paintbrush": ["paint brush"], "paper": ["white paper sheet"],
    },
    # negara: foto bendera dari Commons (pencarian "flag of X")
    "countries": {
        "indonesia": ["flag of Indonesia"], "malaysia": ["flag of Malaysia"], "singapura": ["flag of Singapore"],
        "brunei": ["flag of Brunei"], "filipina": ["flag of the Philippines"], "thailand": ["flag of Thailand"],
        "vietnam": ["flag of Vietnam"], "myanmar": ["flag of Myanmar"], "kamboja": ["flag of Cambodia"],
        "laos": ["flag of Laos"], "timor-leste": ["flag of East Timor"],
        "india": ["flag of India"], "pakistan": ["flag of Pakistan"], "bangladesh": ["flag of Bangladesh"],
        "china": ["flag of China"], "jepang": ["flag of Japan"], "korsel": ["flag of South Korea"],
        "mongolia": ["flag of Mongolia"], "taiwan": ["flag of Taiwan"], "nepal": ["flag of Nepal"],
        "arabsaudi": ["flag of Saudi Arabia"], "turki": ["flag of Turkey"], "iran": ["flag of Iran"],
        "iraq": ["flag of Iraq"], "israel": ["flag of Israel"], "uea": ["flag of the United Arab Emirates"],
        "qatar": ["flag of Qatar"], "yordania": ["flag of Jordan"], "lebanon": ["flag of Lebanon"],
        "suriah": ["flag of Syria"], "yaman": ["flag of Yemen"], "oman": ["flag of Oman"], "kuwait": ["flag of Kuwait"],
        "rusia": ["flag of Russia"], "kazakhstan": ["flag of Kazakhstan"], "uzbekistan": ["flag of Uzbekistan"],
        "inggris": ["flag of the United Kingdom"], "perancis": ["flag of France"], "jerman": ["flag of Germany"],
        "belanda": ["flag of the Netherlands"], "spanyol": ["flag of Spain"], "italia": ["flag of Italy"],
        "portugal": ["flag of Portugal"], "yunani": ["flag of Greece"], "swiss": ["flag of Switzerland"],
        "austria": ["flag of Austria"], "swedia": ["flag of Sweden"], "norwegia": ["flag of Norway"],
        "denmark": ["flag of Denmark"], "finlandia": ["flag of Finland"], "irlandia": ["flag of Ireland"],
        "polandia": ["flag of Poland"], "ukraina": ["flag of Ukraine"], "belgia": ["flag of Belgium"],
        "hungaria": ["flag of Hungary"], "roma": ["flag of Romania"], "bulgaria": ["flag of Bulgaria"],
        "ceska": ["flag of the Czech Republic"], "slowakia": ["flag of Slovakia"], "kroatia": ["flag of Croatia"],
        "serbia": ["flag of Serbia"], "albania": ["flag of Albania"], "lithuania": ["flag of Latvia"],
        "estonia": ["flag of Estonia"], "islandia": ["flag of Iceland"],
        "mesir": ["flag of Egypt"], "maroko": ["flag of Morocco"], "aljazair": ["flag of Algeria"],
        "tunisia": ["flag of Tunisia"], "libia": ["flag of Libya"], "sudan": ["flag of Sudan"],
        "ethiopia": ["flag of Ethiopia"], "kenya": ["flag of Kenya"], "tanzania": ["flag of Tanzania"],
        "uganda": ["flag of Uganda"], "nigeria": ["flag of Nigeria"], "ghana": ["flag of Ghana"],
        "senegal": ["flag of Senegal"], "afrikaselatan": ["flag of South Africa"],
        "madagaskar": ["flag of Madagascar"], "namibia": ["flag of Namibia"],
        "kanada": ["flag of Canada"], "as": ["flag of the United States"], "meksiko": ["flag of Mexico"],
        "kuba": ["flag of Cuba"], "jamaika": ["flag of Jamaica"], "haiti": ["flag of Haiti"],
        "guatemala": ["flag of Guatemala"], "panama": ["flag of Panama"], "costarika": ["flag of Costa Rica"],
        "brazil": ["flag of Brazil"], "argentina": ["flag of Argentina"], "chili": ["flag of Chile"],
        "peru": ["flag of Peru"], "kolombia": ["flag of Colombia"], "venezuela": ["flag of Venezuela"],
        "bolivia": ["flag of Bolivia"], "ekuador": ["flag of Ecuador"], "paraguay": ["flag of Paraguay"],
        "uruguay": ["flag of Uruguay"], "guyana": ["flag of Guyana"],
        "australia": ["flag of Australia"], "selandia": ["flag of New Zealand"],
        "papua": ["flag of Papua New Guinea"], "fiji": ["flag of Fiji"],
    },
}

PASTEL = {"animals": "#FFD66B", "vegetables": "#A8E6A3", "transport": "#6CCBFF", "seasons": "#B8E0E8", "objects": "#C5B3FF", "countries": "#C9E0E8"}


def http_json(url, tries=4, base_delay=6):
    """GET JSON with polite backoff on HTTP 429/5xx."""
    delay = base_delay
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and i < tries - 1:
                time.sleep(delay)
                delay *= 2
                continue
            raise
    return None


def wiki_lead(cat, item_id):
    """Lead image of the English Wikipedia article, via REST summary API."""
    title = (WIKI.get(cat) or {}).get(item_id)
    if not title:
        return None
    url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title.replace(" ", "_"))
    try:
        data = http_json(url)
    except Exception as e:
        print(f"  wiki fail {title}: {repr(e)[:100]}", flush=True)
        return None
    if not data or data.get("type") != "standard":
        return None
    thumb = (data.get("thumbnail") or {}).get("source")
    orig = (data.get("originalimage") or {}).get("source")
    urls = []
    # Wikimedia only serves specific thumb widths; 960 and 500 are always allowed
    for width in ("960px", "500px", "330px"):
        if thumb:
            urls.append(re.sub(r"/(\d+)px-", "/" + width + "-", thumb) if "/thumb/" in thumb else thumb)
    if orig:
        urls.append(orig)
    if not urls:
        return None
    page = (data.get("content_urls") or {}).get("desktop", {}).get("page", "")
    return {"urls": urls, "url": urls[0], "title": "en.wikipedia:" + title, "license": "Wikimedia (lihat halaman sumber)",
            "artist": "", "desc_url": page}


def search_file(term):
    q = urllib.parse.urlencode({
        "action": "query", "generator": "search", "gsrnamespace": "6",
        "gsrsearch": term, "gsrlimit": "5", "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata", "iiurlwidth": str(SIZE), "format": "json",
    })
    try:
        data = http_json("https://commons.wikimedia.org/w/api.php?" + q, tries=3, base_delay=15)
    except Exception as e:
        print(f"  search fail {term}: {repr(e)[:80]}", flush=True)
        return None
    pages = (data.get("query") or {}).get("pages") or {}
    for p in sorted(pages.values(), key=lambda p: p.get("index", 99)):
        ii = (p.get("imageinfo") or [None])[0]
        if not ii or ii.get("mime") not in ("image/jpeg", "image/png"):
            continue
        meta = ii.get("extmetadata") or {}
        lic = (meta.get("LicenseShortName") or {}).get("value", "")
        if any(x in lic.lower() for x in ("non-free", "fair use")):
            continue
        artist = (meta.get("Artist") or {}).get("value", "")
        return {"url": ii.get("thumburl") or ii["url"], "title": p.get("title", ""), "license": lic,
                "artist": artist[:300], "desc_url": ii.get("descriptionurl", "")}
    return None


def fetch(url, tries=4):
    for attempt in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                return r.read()
        except Exception:
            if attempt == tries - 1:
                raise
            time.sleep(8 * (attempt + 1))


def make_square_jpg(data, dest):
    img = Image.open(io.BytesIO(data)).convert("RGB")
    w, h = img.size
    side = min(w, h)
    left, top = (w - side) // 2, (h - side) // 2
    img = img.crop((left, top, left + side, top + side)).resize((SIZE, SIZE), Image.LANCZOS)
    img.save(dest, "JPEG", quality=82, optimize=True)


def placeholder(dest, category):
    color = PASTEL[category]
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">'
           f'<rect width="200" height="200" fill="{color}"/>'
           '<circle cx="100" cy="100" r="58" fill="#FFFFFF" fill-opacity="0.55"/></svg>')
    with open(dest, "w", encoding="utf-8") as f:
        f.write(svg)


def main():
    only = set(sys.argv[1:]) or None
    cred_path = os.path.join(OUT, "credits.json")
    credits = {}
    if os.path.exists(cred_path):
        with open(cred_path, encoding="utf-8") as f:
            credits = json.load(f)
    failed = []
    for cat, items in WANTED.items():
        if only and cat not in only:
            continue
        d = os.path.join(OUT, cat)
        os.makedirs(d, exist_ok=True)
        for item_id, terms in items.items():
            if only and cat not in only and item_id not in only:
                continue
            dest = os.path.join(d, item_id + ".jpg")
            if os.path.exists(dest) and os.path.getsize(dest) > 5000:
                print(f"SKIP {cat}/{item_id}", flush=True)
                continue
            hit = wiki_lead(cat, item_id)
            time.sleep(0.6)
            if not hit:
                for term in terms:
                    hit = search_file(term)
                    if hit:
                        break
                    time.sleep(2)
            if not hit:
                print(f"MISS {cat}/{item_id}", flush=True)
                failed.append(f"{cat}/{item_id}")
                placeholder(os.path.join(d, item_id + ".svg"), cat)
                continue
            try:
                data = None
                last_err = None
                for cand in (hit.get("urls") or [hit["url"]]):
                    try:
                        data = fetch(cand, tries=1)
                        break
                    except Exception as e:
                        last_err = e
                if data is None:
                    raise last_err or RuntimeError("no candidate url worked")
                make_square_jpg(data, dest)
            except Exception as e:
                print(f"DLFAIL {cat}/{item_id}: {repr(e)[:100]}", flush=True)
                failed.append(f"{cat}/{item_id}")
                placeholder(os.path.join(d, item_id + ".svg"), cat)
                continue
            credits[f"{cat}/{item_id}"] = {
                "file": hit["title"], "license": hit["license"],
                "artist": hit["artist"], "source": hit["desc_url"],
            }
            ph = os.path.join(d, item_id + ".svg")
            if os.path.exists(ph):
                os.remove(ph)
            print(f"OK   {cat}/{item_id}  <- {hit['title']} [{hit['license']}]", flush=True)
            time.sleep(0.6)
    with open(cred_path, "w", encoding="utf-8") as f:
        json.dump(credits, f, ensure_ascii=False, indent=1)
    print(f"\ndone. failed: {failed if failed else 'none'}", flush=True)


if __name__ == "__main__":
    main()

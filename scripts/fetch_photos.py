#!/usr/bin/env python3
"""Récupère une photo libre de droits par candidat, depuis Wikimedia Commons.

Pour chaque candidat, on prend l'image principale de sa page Wikipédia en français
(ces images sont sous licence libre), on la télécharge en petite taille dans
docs/img/cand/<id>.jpg et on écrit l'auteur et la licence dans docs/data/photos.js,
pour pouvoir créditer la photo sur le site.

Le script ne fait rien pour une photo déjà récupérée (sauf REFRESH_PHOTOS=1) et
n'échoue jamais la collecte : en cas d'erreur, le site garde les initiales.
"""
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "docs", "data")
IMG = os.path.join(ROOT, "docs", "img", "cand")
UA = "Presidentielle2027StaticSite/1.0 (build script; photos with attribution)"
OK_LICENCES = re.compile(r"^(cc[ -]|cc0|public domain|domaine public|pd\b|gfdl|attribution|copyrighted free use)", re.I)

# Quand l'image principale de Wikipédia n'est pas sous licence libre : un autre fichier libre de Commons.
OVERRIDE = {"glucksmann": "Raphaël Glucksmann-1040795 (cropped).jpg"}

# Candidats sans champ « wiki » dans fiches.js.
EXTRA = {
    "arthaud": "Nathalie Arthaud", "kazib": "Anasse Kazib", "batho": "Delphine Batho",
    "hollande": "François Hollande", "becht": "Olivier Becht", "platret": "Gilles Platret",
    "dupont-aignan": "Nicolas Dupont-Aignan", "philippot": "Florian Philippot",
    "asselineau": "François Asselineau", "polony": "Natacha Polony",
}


def fetch(url, timeout=30):
    """GET poli : on attend et on réessaie si Wikimedia demande de ralentir (HTTP 429)."""
    for attempt in range(5):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or attempt == 4:
                raise
            wait = e.headers.get("Retry-After")
            time.sleep(min(60, int(wait) if wait and wait.isdigit() else 8 * (attempt + 1)))


def get_json(url):
    return json.loads(fetch(url, 20).decode("utf-8"))


def download(url, path):
    data = fetch(url)
    if len(data) < 2000:
        raise ValueError("image trop petite")
    with open(path, "wb") as f:
        f.write(data)


def strip(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def titles():
    src = open(os.path.join(DATA, "fiches.js"), encoding="utf-8").read()
    out = dict(EXTRA)
    for cid, wiki in re.findall(r'\n    "([\w-]+)": \{\n      qui: "[^\n]*",\n      wiki: ("[^"\n]*")', src):
        out[cid] = json.loads(wiki)
    return out


def page_image(lang, title):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "redirects": 1,
                                "prop": "pageimages", "piprop": "name", "titles": title})
    pages = get_json(f"https://{lang}.wikipedia.org/w/api.php?" + q)["query"]["pages"]
    return pages and pages[0].get("pageimage")


def photo(title, cid=""):
    name = OVERRIDE.get(cid) or page_image("fr", title) or page_image("en", title)
    if not name:
        return None
    q = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2,
                                "titles": "File:" + name, "prop": "imageinfo",
                                "iiprop": "url|extmetadata", "iiurlwidth": 500})
    pages = get_json("https://commons.wikimedia.org/w/api.php?" + q)["query"]["pages"]
    if not pages or pages[0].get("missing") or not pages[0].get("imageinfo"):
        return None
    info = pages[0]["imageinfo"][0]
    meta = info.get("extmetadata", {})
    lic = strip(meta.get("LicenseShortName", {}).get("value"))
    if not OK_LICENCES.search(lic):
        return None
    return {"thumb": info.get("thumburl") or info.get("url"), "page": info.get("descriptionurl"),
            "author": strip(meta.get("Artist", {}).get("value")) or "Auteur inconnu",
            "license": lic, "licenseUrl": strip(meta.get("LicenseUrl", {}).get("value")),
            "wiki": "https://fr.wikipedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"))}


def main():
    os.makedirs(IMG, exist_ok=True)
    path_json = os.path.join(DATA, "photos.json")
    try:
        known = json.load(open(path_json, encoding="utf-8"))
    except (OSError, ValueError):
        known = {}
    refresh = os.environ.get("REFRESH_PHOTOS") == "1"
    errors = []
    for cid, title in sorted(titles().items()):
        file = os.path.join(IMG, cid + ".jpg")
        if not refresh and cid in known and os.path.exists(file):
            continue
        try:
            p = photo(title, cid)
            if not p:
                errors.append(f"{cid} : pas de photo libre trouvée")
                continue
            download(p["thumb"], file)
            known[cid] = {"src": f"img/cand/{cid}.jpg", "author": p["author"], "license": p["license"],
                          "licenseUrl": p["licenseUrl"], "page": p["page"], "wiki": p["wiki"]}
            time.sleep(3)
        except Exception as e:  # le site garde les initiales
            errors.append(f"{cid} : {e}")
            time.sleep(3)
    json.dump(known, open(path_json, "w", encoding="utf-8"), ensure_ascii=False, indent=1, sort_keys=True)
    with open(os.path.join(DATA, "photos.js"), "w", encoding="utf-8") as f:
        f.write("/* Photos des candidats : images libres de Wikimedia Commons, avec auteur et licence (scripts/fetch_photos.py). */\n")
        f.write("window.PRESI_PHOTOS = " + json.dumps(known, ensure_ascii=False, sort_keys=True) + ";\n")
    print(f"{len(known)} photo(s) ; {len(errors)} sans photo")
    for e in errors:
        print("  -", e)


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print("Photos non mises à jour :", e)
    sys.exit(0)

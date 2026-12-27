#!/usr/bin/env python3
"""Abysse Academy · construction

  python3 build.py

Produit, à partir de js/manifest.js :
  - index.html            la page de l'appli (fichiers séparés, pour GitHub Pages)
  - sw.js                 le service worker, avec la liste des fichiers à mettre en cache
  - dist/abysse-academy.html   la même appli en UN seul fichier (polices incluses),
                               à ouvrir hors ligne ou à publier comme artefact.
Aucune dépendance : Python 3 suffit.
"""
import base64, hashlib, json, pathlib, re, shutil, subprocess

ROOT = pathlib.Path(__file__).resolve().parent
man = (ROOT / "js/manifest.js").read_text(encoding="utf-8")
# Le manifeste est du JavaScript : on retire les lignes de commentaire « // » puis on lit la liste.
man_sans_commentaires = "\n".join(l for l in man.splitlines() if not l.strip().startswith("//"))
FILES = json.loads(re.search(r"var AA_FILES = (\{.*?\});", man_sans_commentaires, re.S).group(1)
                   .replace("css:", '"css":').replace("js:", '"js":'))
LANG_FILES = json.loads(re.search(r"var AA_LANG_FILES = (\{.*?\});", man_sans_commentaires, re.S).group(1))
VERSION = re.search(r'AA\.VERSION = "([^"]+)"', (ROOT / "js/core/ns.js").read_text(encoding="utf-8")).group(1)

# Identifiant de build : la version + l'empreinte de TOUS les fichiers de l'appli. Sans elle, deux déploiements
# de la même AA.VERSION donnaient les mêmes adresses (?v=…) et le même cache du service worker : les navigateurs
# gardaient l'ancienne version. Avec elle, chaque changement de contenu invalide le cache.
def _build_id():
    h = hashlib.sha1()
    names = list(FILES["css"]) + list(FILES["js"]) + [x for v in LANG_FILES.values() for x in v]
    names += ["manifest.webmanifest", "sw.template.js", "build.py", "js/manifest.js"]
    names += sorted(str(p.relative_to(ROOT)) for p in (ROOT / "assets").rglob("*") if p.is_file())
    for n in names:
        f = ROOT / n
        if f.is_file(): h.update(n.encode()); h.update(f.read_bytes())
    return f"{VERSION}-{h.hexdigest()[:8]}"
BUILD = _build_id()

HEAD = """<!doctype html>
<html lang="fr" data-aa-theme="abysse">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Abysse Academy</title>
<meta name="description" content="Apprendre la plongée en jouant : cours, quiz, révisions espacées. N2, PA20, RIFAP, initiateur.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Abysse Academy">
<meta property="og:title" content="Abysse Academy : apprendre la plongée en jouant">
<meta property="og:description" content="Cours, quiz, révisions espacées, aventures et combats de boss. N2, PA20, RIFAP, initiateur, apnée. Gratuit, hors ligne, sans compte.">
<meta property="og:image" content="https://geoffreyofficial.github.io/abysse-academy/store/graphique/presentation-1024x500-fr.png">
<meta property="og:url" content="https://geoffreyofficial.github.io/abysse-academy/">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#050E1A">
<meta name="color-scheme" content="dark light">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Abysse">
{links}
<script>/* Thème appliqué avant l'affichage pour éviter un flash de couleurs. */
try{{var s=JSON.parse(localStorage.getItem("abysse-academy")||"null"),r=document.documentElement;if(s&&s.profile){{if(s.profile.theme)r.dataset.aaTheme=s.profile.theme;if(s.profile.textSize)r.style.setProperty("--ts",s.profile.textSize);if(s.profile.cvd)r.dataset.aaCvd="1";}}}}catch(e){{}}
/* 2.35.1 : sous test automatisé, le garde-fou anti-défilement horizontal est levé pour que les tests voient encore les vrais débordements. */
if(navigator.webdriver&&!window.AA_XGUARD)document.documentElement.dataset.xraw="1";</script>
{styles}
</head>
<body>
<canvas id="bubbles" aria-hidden="true"></canvas>
<div class="shell">
  <header id="topbar" class="topbar"></header>
  <main id="view" tabindex="-1"></main>
</div>
<div id="tabbar" class="tabbar"></div>
<noscript><p style="padding:24px;font-family:sans-serif">Abysse Academy a besoin de JavaScript.</p></noscript>
{scripts}
</body>
</html>
"""

def write(rel, text):
    p = ROOT / rel; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(text, encoding="utf-8"); return p

# 1. index.html (fichiers séparés, versionnés pour le cache du navigateur)
links = "\n".join([
    '<link rel="manifest" href="manifest.webmanifest">',
    '<link rel="icon" type="image/png" sizes="32x32" href="assets/icons/favicon-32.png">',
    '<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">',
    '<link rel="preload" href="assets/fonts/Unbounded-80da0c63.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="assets/fonts/Figtree-dab710cf.woff2" as="font" type="font/woff2" crossorigin>'])
styles = "\n".join(f'<link rel="stylesheet" href="{c}?v={BUILD}">' for c in FILES["css"])
lang_urls = {k: [f"{f}?v={BUILD}" for f in v] for k, v in LANG_FILES.items()}
scripts = f'<script>window.AA_LANG_FILES={json.dumps(lang_urls)};</script>\n' + "\n".join(f'<script src="{j}?v={BUILD}"></script>' for j in FILES["js"])
page = HEAD.format(links=links, styles=styles, scripts=scripts)
# Sécurité (site web) : seuls les scripts de l'appli, Google (Drive) et Cloudflare (anti-robot) peuvent s'exécuter. Un script
# glissé dans la page (sauvegarde ou lien piégé) est refusé par le navigateur. Les deux scripts écrits dans la page sont
# autorisés par leur empreinte. prepare-www.js retire cette ligne pour l'appli Android (Capacitor injecte son propre script).
hashes = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'" for s in re.findall(r"<script>(.*?)</script>", page, re.S))
csp = f"script-src 'self' {hashes} https://accounts.google.com/gsi/client https://challenges.cloudflare.com; object-src 'none'; base-uri 'none'"
page = page.replace('<meta charset="utf-8">\n', f'<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="{csp}">\n<meta name="referrer" content="strict-origin-when-cross-origin">\n', 1)
write("index.html", page)

# 2. sw.js
assets = ["./", "index.html", "manifest.webmanifest"] + [f"{f}?v={BUILD}" for f in FILES["css"] + FILES["js"] + [x for v in LANG_FILES.values() for x in v]]
assets += sorted(str(p.relative_to(ROOT)) for p in (ROOT / "assets").rglob("*") if p.is_file() and p.suffix in (".woff2", ".png", ".svg", ".webp"))
sw = (ROOT / "sw.template.js").read_text(encoding="utf-8").replace("__VERSION__", BUILD).replace("__ASSETS__", json.dumps(assets, indent=1))
write("sw.js", sw)

# 3. dist/abysse-academy.html (un seul fichier)
def font_inline(css, base):
    def rep(m):
        f = base / m.group(1)
        return "url(data:font/woff2;base64," + base64.b64encode(f.read_bytes()).decode() + ")"
    return re.sub(r"url\(([^)]+\.woff2)\)", rep, css)
css = ""
for c in FILES["css"]:
    txt = (ROOT / c).read_text(encoding="utf-8")
    if c.endswith("fonts.css"): txt = font_inline(txt, (ROOT / c).parent)
    css += f"/* {c} */\n{txt}\n"
js = "window.AA={BUNDLED:true};\n" + "".join(f"\n/* {j} */\n" + (ROOT / j).read_text(encoding="utf-8").replace("</script", "<\\/script") for j in FILES["js"])
# Contenus traduits : chaque fichier devient une fonction, exécutée seulement si la langue est choisie.
lang_js = "window.AA.LANG_FILES={" + ",".join(
    json.dumps(k) + ":[" + ",".join("function(){\n/* " + f + " */\n" + (ROOT / f).read_text(encoding="utf-8").replace("</script", "<\\/script") + "\n}" for f in v) + "]"
    for k, v in LANG_FILES.items()) + "};\n"
js = js.replace("window.AA={BUNDLED:true};\n", "window.AA={BUNDLED:true};\n" + lang_js, 1)
# Photos de faune et flore (2.25) : incluses dans la version un seul fichier.
fau = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted((ROOT / "assets/faune").glob("*.webp"))}
if fau: js = js.replace("window.AA={BUNDLED:true};\n", "window.AA={BUNDLED:true};\n/* assets/faune */\nwindow.AA.FAUNE_IMG=" + json.dumps(fau, separators=(",", ":")) + ";\n", 1)
sig = {p.stem: "data:image/webp;base64," + base64.b64encode(p.read_bytes()).decode() for p in sorted((ROOT / "assets/signes").glob("*.webp"))}
if sig: js = js.replace("window.AA={BUNDLED:true};\n", "window.AA={BUNDLED:true};\n/* assets/signes */\nwindow.AA.SIGNES_IMG=" + json.dumps(sig, separators=(",", ":")) + ";\n", 1)
single = HEAD.format(links="", styles=f"<style>\n{css}</style>", scripts=f"<script>\n{js}\n</script>")
p = write("dist/abysse-academy.html", single)
# 4. dist/artifact.html : même contenu, sans squelette (la page claude.ai fournit doctype, head, body)
art = single.split("<head>",1)[1]
art = art.replace("</head>\n<body>","").replace("</body>\n</html>","")
art = re.sub(r'<meta name="viewport"[^>]*>\n', '', art).replace('<meta charset="utf-8">\n','')
art = art.replace("<title>Abysse Academy</title>", '<title>Abysse Academy</title>\n<meta name="claude:viewport-fit-sides" content="cover">')
write("dist/artifact.html", art.strip()+"\n")
print(f"Abysse Academy v{VERSION} (build {BUILD}) : index.html, sw.js ({len(assets)} fichiers en cache), {p.relative_to(ROOT)} ({p.stat().st_size // 1024} Ko)")

# 5. docs/CARTE-CODE.md : la carte du code est régénérée à chaque build (scripts/carte-code.js, Node).
#    Elle doit être commitée avec le reste : la CI échoue si elle est périmée (voir docs/EQUIPE.md).
if shutil.which("node"):
    subprocess.run(["node", str(ROOT / "scripts/carte-code.js")], check=True)
else:
    print("node absent : docs/CARTE-CODE.md non régénéré")

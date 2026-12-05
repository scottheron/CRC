#!/usr/bin/env python3
"""Turn the wget mirror of crctechs.com into a self-contained static copy in /workspace/crc."""
import os, re, shutil, subprocess, urllib.parse, posixpath
SRC = "/workspace/crc-src/mirror/www.crctechs.com"
DST = "/workspace/crc"
UA = "Mozilla/5.0"

for name in os.listdir(DST):
    if name not in (".git", "README.md", "assets", "tools"):
        p = os.path.join(DST, name); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
for name in os.listdir(SRC):
    s, d = os.path.join(SRC, name), os.path.join(DST, name)
    shutil.copytree(s, d) if os.path.isdir(s) else shutil.copy2(s, d)

ABS = re.compile(r"https?://(?:www\.)?crctechs\.com(/[^\"'\s)<>]*)?")
SKIP = re.compile(r"^/(feed|comments/feed|wp-json|xmlrpc\.php|wp-login|wp-admin)|/feed/?$")
missing = set()

def local_for(path):
    """map a site path to a file in DST, downloading assets if needed; returns site path or None"""
    path = urllib.parse.unquote(path.split("#")[0].split("?")[0]) or "/"
    if SKIP.search(path): return None
    if path.endswith("/"): f = path + "index.html"
    elif "." not in posixpath.basename(path): f = path + "/index.html"
    else: f = path
    full = DST + f
    if not os.path.exists(full):
        if f.endswith("index.html"): return None
        os.makedirs(os.path.dirname(full), exist_ok=True)
        r = subprocess.run(["curl", "-sfL", "-A", UA, "-o", full, "https://www.crctechs.com" + urllib.parse.quote(path)])
        if r.returncode: missing.add(path); return None
    return f

def rel(from_file, target):
    return posixpath.relpath(target, posixpath.dirname(from_file))

STRIP = [
    r"<link[^>]+(wp-json|xmlrpc|EditURI|wlwmanifest|/feed/|shortlink|alternate)[^>]*>\s*",
    r"<script[^>]*>\s*window\._wpemojiSettings.*?</script>\s*",
    r"<script[^>]*wp-emoji[^>]*></script>\s*",
    r"<style[^>]*id=['\"]wp-emoji-styles[^>]*>.*?</style>\s*",
    r"<figure class=\"wp-block-image[^\"]*\"><img[^>]+src=\"blob:[^\"]*\"[^>]*/?></figure>\s*",
    r"(?:<a[^>]*>)?<img[^>]+vault-crypt\.jpg[^>]*/?>(?:</a>)?\s*",
    r"<!--\[if[^\]]*IE[^\]]*\]>.*?<!\[endif\]-->\s*",
]

for root, _, files in os.walk(DST):
    if "/.git" in root: continue
    for fn in files:
        if not fn.endswith((".html", ".css")): continue
        fp = os.path.join(root, fn); site = fp[len(DST):]
        t = open(fp, encoding="utf-8", errors="replace").read()
        if fn.endswith(".html"):
            for pat in STRIP: t = re.sub(pat, "", t, flags=re.S | re.I)
        def sub(m):
            path = m.group(1) or "/"
            frag = "#" + path.split("#", 1)[1] if "#" in path else ""
            tgt = local_for(path)
            if not tgt: return m.group(0)
            r = rel(site, tgt)
            if r.endswith("index.html") and fn.endswith(".html"): r = r[:-10] or "./"
            return r + frag
        t = ABS.sub(sub, t)
        if fn.endswith(".html"):
            # wget's "index.html" links -> folder links, and hook in our fixes stylesheet last
            t = re.sub(r'(href=")((?:\.\./)*[^":]*?)index\.html(#[^"]*)?"', lambda m: f'{m.group(1)}{m.group(2) or "./"}{m.group(3) or ""}"', t)
            css = rel(site, "/assets/crc-fixes.css")
            t = t.replace("</head>", f'<link rel="stylesheet" href="{css}" />\n</head>', 1)
            t = re.sub(r"<body([^>]*)>", lambda m: f'<body{m.group(1)} data-page="{site.strip("/").replace("/index.html","") or "home"}">'.replace('data-page="index.html"','data-page="home"'), t, count=1)
        open(fp, "w", encoding="utf-8").write(t)
# Team captions: split "Name Title" into a name line and a title line
def split_caption(m):
    txt = re.sub(r"<br ?/?>", " ", m.group(2)); txt = re.sub(r"\s+", " ", txt).strip()
    toks = txt.split(" ")
    n = 2 if len(toks) > 1 and (toks[1].endswith(".") or toks[:2] == ["James", "Cosgrove"]) else 1
    name, role = " ".join(toks[:n]), " ".join(toks[n:])
    return f'{m.group(1)}<span class="crc-name">{name}</span><span class="crc-role">{role}</span></p>'
for f in ("index.html", "who-is-crc/team-crc/index.html"):
    fp = os.path.join(DST, f); t = open(fp, encoding="utf-8").read()
    t = re.sub(r'(<p id="caption-attachment-\d+" class="wp-caption-text">)(.*?)</p>', split_caption, t, flags=re.S)
    open(fp, "w", encoding="utf-8").write(t)

# Dead link (404 on the live site too): keep the text, drop the link
fp = os.path.join(DST, "2014/08/29/crc-technologies-announces-partnership/index.html")
t = open(fp, encoding="utf-8").read()
t = re.sub(r'<a [^>]*href="http://www\.crctechs\.com/services/authair/"[^>]*>(.*?)</a>', r"\1", t, flags=re.S)
open(fp, "w", encoding="utf-8").write(t)

# Home page lacks the company footer block the inner pages have: copy it over
inner = open(os.path.join(DST, "contact-us/index.html"), encoding="utf-8").read()
m = re.search(r'\s*<div id="footer-widgets">.*?<!-- end #footer-widgets -->', inner, re.S)
home_fp = os.path.join(DST, "index.html"); home = open(home_fp, encoding="utf-8").read()
if m and 'id="footer-widgets"' not in home:
    home = home.replace('<div id="footer">', m.group(0).strip() + '\n\t\t<div id="footer">', 1)
    open(home_fp, "w", encoding="utf-8").write(home)
# Bio pages: tag paragraphs that hold only a certification badge so CSS can lay them out as tiles
import glob as _glob
for fp in _glob.glob(os.path.join(DST, "who-is-crc/team-crc/bio-*/index.html")) + _glob.glob(os.path.join(DST, "bio-*/index.html")):
    t = open(fp, encoding="utf-8").read()
    t = re.sub(r'<p>(\s*(?:<a [^>]*>\s*)?<img (?![^>]*width="100" height="150")[^>]*class="[^"]*alignleft[^"]*"[^>]*>\s*(?:</a>\s*)?)</p>', r'<p class="crc-cert">\1</p>', t)
    t = re.sub(r'\n?<p>&nbsp;</p>', '', t)
    # badges: drop srcset/sizes and WordPress "-300x123" thumbnails so the sharp originals are used
    def _sharp(m):
        tag = re.sub(r'\s(?:srcset|sizes)="[^"]*"', '', m.group(0))
        return re.sub(r'-\d+x\d+(\.(?:jpe?g|png|gif))', r'\1', tag)
    t = re.sub(r'<p class="crc-cert">.*?</p>', _sharp, t, flags=re.S)
    # real certification names as alt text (the popover caption uses it)
    _ALT = {"MCTS_2013rgb_1078_1079_1309": "Microsoft Certified Technology Specialist (MCTS)", "MCTS_2013rgb_1078_1079": "Microsoft Certified Technology Specialist (MCTS)",
            "MCITP_2013rgb_1084": "Microsoft Certified IT Professional (MCITP)", "ccna_routerswitching_med": "Cisco CCNA Routing and Switching",
            "Network+Certified": "CompTIA Network+ Certified", "Security+_Certified": "CompTIA Security+ Certified", "A+_Certified": "CompTIA A+ Certified",
            "CED_RNS_Logo_RGB": "CEDIA Residential Networking Specialist", "CEH-logo": "Certified Ethical Hacker (CEH)"}
    def _alt(m):
        tag = m.group(0); src = re.search(r'src="[^"]*/([^"/]+)\.(?:jpe?g|png|gif)"', tag)
        name = _ALT.get(src.group(1)) if src else None
        return re.sub(r'alt="[^"]*"', f'alt="{name}"', tag) if name else tag
    t = re.sub(r'<p class="crc-cert">.*?</p>', lambda m: re.sub(r'<img [^>]*>', _alt, m.group(0)), t, flags=re.S)
    if 'crc-cert-clear' not in t:  # start the badge rows below the floated headshot
        t = t.replace('<p class="crc-cert">', '<div class="crc-cert-clear"></div><p class="crc-cert">', 1)  # empty spacer paragraphs break the badge rows
    # popover script for certification badge tiles
    site = fp[len(DST):]
    js = rel(site, "/assets/crc-badges.js")
    if "crc-badges.js" not in t:
        t = t.replace("</body>", f'<script src="{js}" defer></script>\n</body>', 1)
    open(fp, "w", encoding="utf-8").write(t)
print("missing:", sorted(missing))

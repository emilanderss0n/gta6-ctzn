"""Makes the website from README.md and the text files in pages/.

Run it after every change to a text, then commit what it wrote:
  pip install markdown-it-py pillow
  python tools/build-site.py

It writes index.html, site/*.html and site/tiles/. Don't edit those by hand.
The looks live in site/site.css and site/graph.css, the graph's data in site/graph.js.
"""
import hashlib
import html
import re
from pathlib import Path

from markdown_it import MarkdownIt
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
PAGES = ROOT / "pages"
ADDRESS = "https://emilanderss0n.github.io/gta6-ctzn/"
REPO = "https://github.com/emilanderss0n/gta6-ctzn"

# Old addresses on GitHub that only point to other pages. The website never had them.
SIGNPOSTS = {"clones-and-meteorites", "project-remus"}

# The part of a picture that shows on the home page: file and left, top, right, bottom in pixels.
# Phones show a square of it. A third value says which side they keep.
TILES = {
    "Members": ("mask.jpg", (0, 22, 958, 561), "0"),
    "The slides": ("ritual-slides.jpg", (0, 0, 440, 248)),
    "Places": ("tallaloko-map.jpg", (330, 90, 1770, 900)),
    "Alphabet": ("alphabet.png", (20, 12, 1160, 653)),
    "Clones": ("stranger.jpg", (392, 84, 784, 304)),
    "Meteorites": ("kenton-photo.jpg", (4, 4, 664, 375)),
    "Hard drive video": ("hard-drive-video.jpg", (10, 52, 426, 286)),
    "The same curse in two cities": ("hex-paintings.jpg", (20, 80, 980, 620)),
    "The Leviathan and the wrecks": ("black-hole-wrecks.jpg", (20, 470, 1220, 1145)),
    "The fire tower pictures": ("fire-tower-photo.jpg", (24, 24, 1020, 584)),
    "Ringing phones": ("ringing-phones-map.jpg", (460, 300, 1740, 1020)),
    "Endings and after the story": "endings.svg",
    "Hidden Morse messages": "morse.svg",
    "Is there one big mystery?": "loose-ends.svg",
}

markdown = MarkdownIt("commonmark").enable("table")


def slug(heading):
    """The same anchors GitHub makes, so links work in both places."""
    text = re.sub(r"<[^>]+>", "", heading)
    return re.sub(r"[^\w\- ]", "", html.unescape(text).strip().lower()).replace(" ", "-")


def version(name):
    return hashlib.md5((SITE / name).read_bytes()).hexdigest()[:8]


def web_address(link, base):
    """Turns a link between text files into one between web pages."""
    if link.startswith(ADDRESS):
        return base + link.removeprefix(ADDRESS) or "./"
    if re.match(r"\w+:", link) or link.startswith("#"):
        return link
    path, _, anchor = link.partition("#")
    name = Path(path).stem
    if path.endswith("README.md"):
        path = base or "./"
    elif path.endswith(".md"):
        path = f"{base}site/{name}.html"
    elif "images/" in path:
        path = f"{base}images/{Path(path).name}"
    return path + ("#" + anchor if anchor else "")


def picture(source, alt, first):
    with Image.open(ROOT / "images" / Path(source).name) as image:
        width, height = image.size
    loading = "" if first else ' loading="lazy"'
    return (f'<a class="picture" href="{source}">'
            f'<img src="{source}" alt="{alt}" width="{width}" height="{height}"{loading} decoding="async"></a>')


def paths_tree(chart):
    """Turns the Mermaid flowchart into a nested list, which the style sheet draws as lines."""
    names, children, order = {}, {}, []
    node = r'(\w+)(?:\[\"(.*?)\"\]|\{\"(.*?)\"\})?'
    for start, box, question, label, end, end_box, end_question in re.findall(
            node + r'\s*-->(?:\|\"?(.*?)\"?\|)?\s*' + node, chart):
        for name, text in ((start, box or question), (end, end_box or end_question)):
            if text:
                names[name] = text
            order.append(name)
        children.setdefault(start, []).append((label, end))

    def outcome(text):
        if "oth die" in text:
            return " is-dead"
        return " is-half" if "dies" in text else " is-alive"

    def item(name, label):
        below = children.get(name)
        choice = f'<span class="choice">{label}</span>' if label else ""
        kind = "" if below else " is-end" + outcome(names[name])
        inner = f"<ul>{''.join(item(end, text) for text, end in below)}</ul>" if below else ""
        return f'<li><div class="stop{kind}">{choice}<span class="name">{names[name]}</span></div>{inner}</li>'

    return f'<div class="paths"><ul>{item(order[0], "")}</ul></div>'


def render(text, base):
    """Markdown to the HTML inside a page. Returns it with its headings."""
    charts = []

    def keep_chart(match):
        charts.append(paths_tree(match[1]))
        return f"CHART{len(charts) - 1}"

    text = re.sub(r"```mermaid\n(.*?)```", keep_chart, text, flags=re.S)
    page = markdown.render(text)
    for number, chart in enumerate(charts):
        page = page.replace(f"<p>CHART{number}</p>", chart)
    page = re.sub(r'(<a href=")([^"]+)"', lambda m: f'{m[1]}{html.escape(web_address(html.unescape(m[2]), base))}"', page)

    seen = []

    def image(match):
        seen.append(match[1])
        return picture(web_address(match[1], base), match[2], len(seen) == 1)

    page = re.sub(r'<img src="([^"]+)" alt="([^"]*)" />', image, page)
    page = re.sub(r'<p>(<a class="picture".*?</a>)</p>\n<p><em>(.*?)</em></p>',
                  r"<figure>\1<figcaption>\2</figcaption></figure>", page)
    page = re.sub(r'<p>(<a class="picture".*?</a>)</p>', r"<figure>\1</figure>", page)

    page = re.sub(r"<strong>\((Proven|Likely|Guess)\)</strong>",
                  lambda m: f'<span class="proof is-{m[1].lower()}">{m[1]}</span>', page)
    page = re.sub(r"<strong>(Proven|Likely|Guess):</strong>",
                  lambda m: f'<strong class="proof is-{m[1].lower()}">{m[1]}:</strong>', page)

    def table(match):
        columns = match[0].split("</thead>")[0].count("<th")
        wide = ' is-wide" tabindex="0" role="region" aria-label="Table' if columns > 4 else ""
        return f'<div class="table-box{wide}">{match[0]}</div>'

    page = re.sub(r"<table>.*?</table>", table, page, flags=re.S)
    page = page.replace("<th></th>", "<td></td>")

    headings, used = [], {}

    def heading(match):
        anchor = slug(match[2])
        count = used.get(anchor, 0)
        used[anchor] = count + 1
        anchor += f"-{count}" if count else ""
        headings.append((int(match[1]), match[2], anchor))
        return f'<h{match[1]} id="{anchor}">{match[2]}</h{match[1]}>'

    page = re.sub(r"<h(\d)>(.*?)</h\1>", heading, page)
    return page, headings


def menu():
    """The links at the top, read from the menu line that every text page starts with."""
    line = (PAGES / "members.md").read_text(encoding="utf8").split("\n", 1)[0]
    found = re.findall(r"\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*", line)
    links = [(label or current, "members" if current else Path(path).stem) for label, path, current in found]
    return [("Graph", "graph")] + [link for link in links if link[1] != "README"]


def shell(name, title, description, body, base, section=None):
    links = []
    for label, page in menu():
        here = ' aria-current="page"' if page == name else ' aria-current="true"' if page == section else ""
        links.append(f'<li><a href="{base}site/{page}.html"{here}>{label}</a></li>')
    here = ' aria-current="page"' if name == "index" else ""
    extra = f'\n<link rel="stylesheet" href="graph.css?v={version("graph.css")}">' if name == "graph" else ""
    address = ADDRESS if name == "index" else f"{ADDRESS}site/{name}.html"
    notes = re.search(r"\n(This is an unofficial fan project\..*)", (ROOT / "README.md").read_text(encoding="utf8"))[1]
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(description)}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(description)}">
<meta property="og:image" content="{ADDRESS}images/graph.png">
<meta property="og:url" content="{address}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{address}">
<link rel="icon" href="{base}site/icon.png">
<link rel="stylesheet" href="{base}site/site.css?v={version("site.css")}">{extra}
</head>
<body>
<a class="skip-link" href="#content">Skip to the text</a>
<header class="site-header">
<div class="header-inner">
<a class="site-logo" href="{base or './'}"{here}><span class="signs"></span><span class="spoken">CTZN, home page</span></a>
<nav class="site-nav" aria-label="Pages">
<button class="menu-button" type="button" popovertarget="site-menu" aria-controls="site-menu">Menu</button>
<ul id="site-menu" class="site-menu" popover="auto">
{chr(10).join(links)}
</ul>
</nav>
</div>
</header>
<script src="{base}site/site.js?v={version("site.js")}"></script>
{body}
<footer class="site-footer">
<p>{html.escape(notes, quote=False)}</p>
<p><a href="{REPO}">This site on GitHub</a></p>
</footer>
</body>
</html>
"""


def plain(text):
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return re.sub(r"[*`]", "", text).strip()


def text_page(path):
    lines = path.read_text(encoding="utf8")
    first, text = lines.split("\n", 1)
    section = "other-finds" if "**Other mysteries**]" in first else None
    text, _, after = text.rpartition("\n---\n")
    after = re.search(r"\*\*(Next|Back to):\*\* \[([^\]]+)\]\(([^)]+)\)", after)
    body, headings = render(text, "../")
    title = next(re.sub(r"<[^>]+>", "", label) for level, label, _ in headings if level == 1)
    intro = next(plain(block) for block in re.split(r"\n\s*\n", text)
                 if block.strip() and not re.match(r"\s*(#|!|\||-|\*\*On this)", block))
    parts = [(label, anchor) for level, label, anchor in headings if level == 2]
    contents = ""
    if len(parts) > 2:
        body = re.sub(r"<p><strong>On this page</strong></p>\n<ul>.*?</ul>",
                      lambda m: f'<div class="contents">{m[0]}</div>', body, count=1, flags=re.S)
        items = "".join(f'<li><a href="#{anchor}">{label}</a></li>' for label, anchor in parts)
        contents = f'\n<nav class="toc" aria-labelledby="toc-title"><p id="toc-title">On this page</p><ul>{items}</ul></nav>'
    onward = ""
    if after:
        target = web_address(after[3], "../")
        onward = f'\n<p class="next-page"><span>{after[1]}</span> <a href="{target}">{after[2]}</a></p>'
    content = f'<main class="page{" has-toc" if contents else ""}" id="content">\n<article class="prose">\n{body}{onward}\n</article>{contents}\n</main>'
    short = intro if len(intro) < 200 else intro[:197].rsplit(" ", 1)[0] + "..."
    (SITE / f"{path.stem}.html").write_text(
        shell(path.stem, f"{html.unescape(title)} | GTA 6: who is CTZN?", short, content, "../", section), encoding="utf8", newline="\n")
    return path.stem


def tile(title, link, description):
    source = TILES[title]
    if isinstance(source, str):
        name = source
    else:
        name = slug(title) + ".webp"
        with Image.open(ROOT / "images" / source[0]) as image:
            image.convert("RGB").crop(source[1]).resize((720, 405), Image.LANCZOS).save(SITE / "tiles" / name, quality=82)
    text, _ = render(description, "")
    text = text.strip().removeprefix("<p>").removesuffix("</p>")
    focus = f' style="--focus: {source[2]}"' if len(source) == 3 and source is not name else ""
    return (f'<li class="tile"><img src="site/tiles/{name}" alt=""{focus} width="720" height="405" loading="lazy" decoding="async">'
            f'<h3><a href="{web_address(link, "")}">{title}</a></h3><p>{text}</p></li>')


def home_page():
    text = (ROOT / "README.md").read_text(encoding="utf8")
    opening, *sections = re.split(r"\n## ", text)
    title = re.match(r"# (.*)", opening)[1]
    intro = [block for block in re.split(r"\n\s*\n", opening)[1:] if not re.match(r"\[!\[|\*\*\[", block.strip())]
    words, _ = render("\n\n".join(intro), "")

    groups, notes = [], []
    for section in sections:
        name, _, content = section.partition("\n")
        rows = re.findall(r"^\| \*\*\[([^\]]+)\]\(([^)]+)\)\*\* \| (.*) \|$", content, flags=re.M)
        if not rows:
            notes.append((name, content))
            continue
        rest = re.sub(r"^\|.*\n?", "", content, flags=re.M).strip()
        around = [block for block in re.split(r"\n\s*\n", rest) if block]
        group = {"name": name, "tiles": [tile(*row) for row in rows], "text": around}
        if len(rows) == 1 and groups:
            groups[-1]["name"] += " and " + name[0].lower() + name[1:]
            groups[-1]["tiles"] += group["tiles"]
        else:
            groups.append(group)

    parts = []
    for group in groups:
        before = f'<p>{plain(group["text"][0])}</p>' if group["text"] else ""
        later = render("\n\n".join(group["text"][1:]), "")[0] if len(group["text"]) > 1 else ""
        size = "is-four" if len(group["tiles"]) % 4 == 0 else "is-three"
        parts.append(f'<section class="tiles {size}"><header><h2 id="{slug(group["name"])}">{group["name"]}</h2>{before}</header>'
                     f'<ul>{"".join(group["tiles"])}</ul>{later}</section>')
    columns = []
    for name, content in notes:
        content = re.sub(r"\n\s*This is an unofficial fan project\..*", "", content)
        columns.append(f'<section><h2 id="{slug(name)}">{name}</h2>{render(content, "")[0]}</section>')

    with Image.open(ROOT / "images" / "graph.png") as image:
        width, height = image.size
    body = f"""<main class="page home" id="content">
<section class="home-opening">
<div class="opening-text">
<h1>{title}</h1>
{words}<a class="button" href="site/graph.html">Open the graph</a>
</div>
<a class="opening-graph" href="site/graph.html"><img src="images/graph.png" alt="The graph: members, what happens to a guest, helpers and people who got close" width="{width}" height="{height}" fetchpriority="high"></a>
</section>
{chr(10).join(parts)}
<div class="home-notes">{"".join(columns)}</div>
</main>"""
    (ROOT / "index.html").write_text(shell("index", title, plain(intro[0]), body, ""), encoding="utf8", newline="\n")


def graph_page():
    content = (ROOT / "tools" / "graph-body.html").read_text(encoding="utf8")
    body = f'<main class="page graph-page" id="content">\n{content}</main>\n<script src="graph.js?v={version("graph.js")}"></script>'
    (SITE / "graph.html").write_text(
        shell("graph", "The CTZN graph | GTA 6: who is CTZN?", "Who belongs to the cult in GTA 6, what happens to a guest, and who got too close. Click a dot to see the proof.",
              body, "../"), encoding="utf8", newline="\n")


if __name__ == "__main__":
    (SITE / "tiles").mkdir(exist_ok=True)
    made = [text_page(path) for path in sorted(PAGES.glob("*.md")) if path.stem not in SIGNPOSTS]
    home_page()
    graph_page()
    print(f"index.html, site/graph.html and {len(made)} text pages:", ", ".join(made))

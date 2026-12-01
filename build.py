# Baut lernhub.html + daten.js + lektionen.js + aufbau.css + aufbau.js zu einer einzigen Datei: Mom-Test-Lernhub.html (und index.html)
import pathlib
h = pathlib.Path(__file__).with_name
html = h('lernhub.html').read_text(encoding='utf-8')
for name in ['daten.js', 'lektionen.js', 'aufbau.js']:
    js = h(name).read_text(encoding='utf-8')
    assert '</script' not in js.lower()
    tag = f'<script src="{name}"></script>'
    assert html.count(tag) == 1, name
    html = html.replace(tag, f'<script>\n{js}\n</script>')
tag = '<link rel="stylesheet" href="aufbau.css">'
assert html.count(tag) == 1
html = html.replace(tag, '<style>\n' + h('aufbau.css').read_text(encoding='utf-8') + '\n</style>')
for ziel in ['Mom-Test-Lernhub.html', 'index.html']:  # index.html für GitHub Pages
    h(ziel).write_text(html, encoding='utf-8')
print('Mom-Test-Lernhub.html und index.html gebaut,', len(html) // 1024, 'KB')

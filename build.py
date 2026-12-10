"""Builds index.html from src/persona.src.html.
Inlines d3, topojson-client, the world map and the city list, so the page opens offline.
Three.js is loaded at run time from vendor/three.min.js, or from cdnjs if that file is missing.
Run: npm install  then  python3 build.py
"""
import json, pathlib
root = pathlib.Path(__file__).parent
src = (root / 'src' / 'persona.src.html').read_text(encoding='utf8')
nm = root / 'node_modules'
d3 = (nm / 'd3/dist/d3.min.js').read_text(encoding='utf8')
tj = (nm / 'topojson-client/dist/topojson-client.min.js').read_text(encoding='utf8')
world = json.dumps(json.loads((nm / 'world-atlas/countries-110m.json').read_text(encoding='utf8')), separators=(',', ':'))
cities = (root / 'data' / 'cities.txt').read_text(encoding='utf8')
libs = f'<script>{d3}</script>\n<script>{tj}</script>\n<script>const WORLD={world};</script>'
assert '<!--LIBS-->' in src and '<!--CITIES-->' in src, 'markers missing'
out = src.replace('<!--LIBS-->', libs).replace('<!--CITIES-->', '<script>const CITY_RAW=' + json.dumps(cities) + ';</script>')
(root / 'index.html').write_text(out, encoding='utf8')
print('built index.html', len(out) // 1024, 'KB')

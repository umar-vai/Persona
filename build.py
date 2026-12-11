"""Builds index.html from src/persona.src.html.

Inlines d3, topojson-client, the world map, the city list and the 3D modules
(src/3d/config.js, src/3d/core.js, src/3d/scenes/*.js), so the page opens
offline as one file. Three.js itself is loaded at run time from
vendor/three.min.js, or from cdnjs if that file is missing.

Run:  npm install   then   python build.py   (or: npm run build)
"""
import json
import pathlib

root = pathlib.Path(__file__).parent
read = lambda p: p.read_text(encoding='utf8')

src = read(root / 'src' / 'persona.src.html')
nm = root / 'node_modules'
d3 = read(nm / 'd3/dist/d3.min.js')
tj = read(nm / 'topojson-client/dist/topojson-client.min.js')
world = json.dumps(json.loads(read(nm / 'world-atlas/countries-110m.json')), separators=(',', ':'))
cities = read(root / 'data' / 'cities.txt')

# 3D modules: config first, then the engine, then every scene file
d3dir = root / 'src' / '3d'
parts = [d3dir / 'config.js', d3dir / 'core.js'] + sorted((d3dir / 'scenes').glob('*.js'))
three_d = '\n'.join(f'<script>/* {p.relative_to(root).as_posix()} */\n{read(p)}</script>' for p in parts)

# sound effects (src/audio/*.js)
sfx = '\n'.join(f'<script>/* {p.relative_to(root).as_posix()} */\n{read(p)}</script>' for p in sorted((root / 'src' / 'audio').glob('*.js')))

# plain data files (src/data/*.js): knowledge tree, history, trade
data = '\n'.join(f'<script>/* {p.relative_to(root).as_posix()} */\n{read(p)}</script>' for p in sorted((root / 'src' / 'data').glob('*.js')))

qard_js = read(root / 'src' / 'qard' / 'qard.js')
qard_css = read(root / 'src' / 'qard' / 'qard.css')

libs = f'<script>{d3}</script>\n<script>{tj}</script>\n<script>const WORLD={world};</script>'
for marker in ('/*QARDJS*/', '/*QARDCSS*/', '<!--LIBS-->', '<!--CITIES-->', '<!--DATA-->', '<!--SFX-->', '<!--3D-->'):
    assert marker in src, f'marker {marker} missing in src/persona.src.html'
out = (src.replace('<!--LIBS-->', libs)
          .replace('<!--CITIES-->', '<script>const CITY_RAW=' + json.dumps(cities) + ';</script>')
          .replace('<!--DATA-->', data)
          .replace('<!--SFX-->', sfx)
          .replace('<!--3D-->', three_d)
          .replace('/*QARDJS*/', qard_js)
          .replace('/*QARDCSS*/', qard_css))
(root / 'index.html').write_text(out, encoding='utf8', newline='\n')
print('built index.html', len(out) // 1024, 'KB with', len(parts), '3D modules')

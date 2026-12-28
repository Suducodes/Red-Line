"""python tools/sheet.py out.jpg a.png b.png ...: views side by side"""
import sys
from PIL import Image
im = [Image.open(f).convert('RGB') for f in sys.argv[2:]]
h = min(780, min(m.height for m in im)); im = [m.resize((m.width * h // m.height, h)) for m in im]
o = Image.new('RGB', (sum(m.width for m in im), h)); x = 0
for m in im: o.paste(m, (x, 0)); x += m.width
o.save(sys.argv[1], quality=88)

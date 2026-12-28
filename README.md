# Red Line

A metro ride through the bloodstream, from blue blood to red. Every stop is a city and the cells are its people.
The plan, look rules and order of work are in [ARCHITECTURE.md](ARCHITECTURE.md).

**Play it: https://suducodes.github.io/Red-Line/** (a computer with a keyboard; sound on)

![The market](docs-shots/3-market.jpg)

You are a T cell on your first day, guarding No. 120, a red blood cell on hers. Four shops, four jars of used air, one train to the lungs.
Before it starts you find your own pulse and tap it in: from then on the whole city, its light, its music and its work, beats at the speed of your heart.

- **Chapter one, "First shift"**: pump the bakery's fire (mitochondria), pull the ropes that make the town breathe (the diaphragm), thread beads by a pattern (a ribosome), collect a parcel from the post office (the Golgi), and find the last house.
- **The big market**: wide streets on the inside of a vein, so the city curves up and over you. A motorbike, a map, a crowd.
- **The train**: vena cava, right atrium, tricuspid valve, right ventricle, pulmonary valve, pulmonary artery, lungs.
- **Sound**: no recordings. Heart, music, voices and engine are computed in the browser when the game starts.

![Pulling the ropes](docs-shots/2-ropes.jpg)

| Key | |
|---|---|
| W A S D | walk, ride |
| Shift | faster |
| E | do it, get on, get off |
| Space | go on |
| 1 2 3 | beads |
| Drag, wheel | look around |
| N | sound off and on |

## Run

```
npm install
npm run dev
```

Open http://localhost:5223. `?at=lanes`, `?at=street` and `?at=terrace` start in that place without the opening.

Needs a real graphics chip to look its best. On laptops Windows often gives the browser the small one: Settings, System,
Display, Graphics, pick the browser, High performance. Weak chips get a lighter version by themselves;
`?look=full` or `?look=fast` decides by hand.

## Rebuild the art

The models are made by Python scripts inside Blender 5.1 (`blender` below is its full path):

```
python art/textures.py
blender -b -P art/bake.py -- street 64
blender -b -P art/bake.py -- train 96
blender -b -P art/bake.py -- ride 32
blender -b -P art/bake.py -- city 24
blender -b -P art/bake.py -- terrace 64
blender -b -P art/bake.py -- courier 48
blender -b -P art/bake.py -- guardian 48
python art/pack.py
```

The scripts write full-quality files to `art/raw`; `pack.py` makes the files the browser downloads. `art/raw` is not in this repository; the scripts make it again.

`tools/look.sh` renders path-traced previews. `node tools/shot.mjs <folder> "name=js"` photographs the running page.

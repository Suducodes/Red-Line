# Red Line

A metro ride through the bloodstream. Every district is a city, every citizen is a cell doing its real job,
and the player is a memory T cell, a quiet veteran who watches over a much smaller partner like a big brother. She is a red cell courier, who carries carbon
dioxide to the lungs, swaps it for oxygen and delivers it to whoever is running out. He helps her on the line; he can
also leave the vessels, which she cannot, to look for the one enemy his key fits. For children and adults alike.

**The one rule: the job is the lesson.** If something needs explaining in words, the place or the job is
designed wrong. Fix that before writing a sentence.

## 1. The look

Designed shapes, real light. Proportions are exaggerated on purpose; cloth, glass, wet tissue and air behave
like the real thing. Closest references: *Ratatouille*, *Elemental*, *Kena*. *Osmosis Jones*, *Cells at Work*
and *The Magic School Bus* are inspiration for spirit only: no character, costume or layout is copied.

**The blob test.** Nothing ships unless it passes all six:

1. **Silhouette.** Filled in solid black, you can still tell who or what it is.
2. **Made by someone.** Seams, straps, hinges, wear. Things show how they are put together and used.
3. **Three sizes of detail.** Big shape, medium parts, small surface. No large empty surfaces, no even noise.
4. **Not symmetrical.** A bag on one side, a leaning tower, a repaired patch.
5. **Anatomy underneath.** Each shape comes from a real structure, and we can name which one.
6. **Light does the work.** It sits in its place: contact shadow, bounced colour, something behind it.

Not allowed: bare spheres and capsules, floating glow orbs, purple-blue neon gradients, rounded cards.

**Colour tells you where you are.** Blood without oxygen is dark red, never blue (a common mistake worth
undoing). So the veins are dusk: crimson, plum and lamp amber. The lungs are the only place with sky. The
arteries are morning: scarlet, cream, gold. Uniforms change from dark to bright at the lungs, on screen.

## 2. The line

| # | Station | The true thing you see | The place |
|---|---|---|---|
| 1 | **Vena Cava** | Used blood returning, slow and low pressure | Freight district at dusk |
| 2 | **Right Atrium** | The sinus node sets the beat for the whole heart | Concourse with the signal tower |
| 3 | **Right Ventricle** | Tricuspid gate slams behind you, pulmonary opens ahead. Pressure moves the gates, not muscle | A hall whose walls close in |
| 4 | **Lungs** | Oxygen in, carbon dioxide out, across a wall far thinner than a hair | Glass sky city, wind through the streets |
| 5 | **Left Atrium** | Four pulmonary veins join | Four lines meet in a bright terminal |
| 6 | **Left Ventricle** | Its wall is about three times thicker than the right's: it feeds the whole body | The great engine hall |
| 7 | **Aorta** | The fastest blood in the body | Express viaduct between towers |
| 8 | **Muscle / Brain** | Capillaries narrower than you are: you fold to fit | Alley deliveries that switch the lights on |

Loop: 8 leads back to 1. One full lap is the finished game; each station also stands alone.

**Kept honest:** most carbon dioxide travels dissolved in the plasma as bicarbonate, and only part of it rides
on red cells. So the courier carries some, and the river beside the tracks visibly carries the rest. Sizes and
speeds are not to scale, and the credits say so.

## 3. The cast

| Who | Real job | Design idea |
|---|---|---|
| **Guardian** (memory T cell, you) | A veteran: he met his enemy once, lived, and never forgets its shape. Can leave the vessels. Memory T cells last for years, a red cell about 120 days, so he looks after her | A grown man, about 25: sunglasses, short beard, watch, arms folded, seldom smiles, and then only at her. Violet shirt = the colour of a stained lymphocyte. The key on his back = his receptor, two different chains side by side; it lights when it meets its match again |
| **Courier** (red cell, your guide) | Carries oxygen on haemoglobin, four at a time | Small and sturdy. Dished hat and round padded coat echo the real disc with its hollow middle. Satchel rack with **four** jars |
| **Patrol** (neutrophil) | First to an infection, lives fast | Tall, pale, long soft coat whose hem reaches ahead of them; three-lobed collar for the lobed nucleus |
| **Repair crew** (platelet) | Plugs leaks, throws fibrin nets | Tiny and in gangs, plated work suits, net launchers |
| **Conductor** (pacemaker cell) | Fires the beat unprompted | Upright, never still, baton |
| **Gatekeepers** (valve) | Stop backflow | Pairs and trios on tension cords |
| **Lung host** (alveolar cell) | The thin wall for the swap | Translucent, light clothes, kite-like |
| **Residents** (muscle, nerve) | Use what you bring | The delivery changes how they look and move |

Two shared body rigs (small, tall) and one animation set, so new citizens cost design time, not plumbing.

## 4. Playing it

- **Ride.** The metro runs by itself. Look around, change seats, lean out. Cinematic framing at gates.
- **Walk.** At a station you get off and explore the block on foot, third person.
- **Deliver.** Someone needs something. You can see it: a dim window, a slumped worker, a stalled machine.
  The delivery visibly fixes it.
- **Wander.** Free ride: any station, any time, no job.

**The two of them** (`src/bond.ts`). He pats her hat; a heavy heartbeat sends a gust down the street and he turns into it
while she ducks behind him; something in a window makes her linger, and if he stops he holds a hand out until she has
caught up. A moment always lets go as soon as the player walks.

**No text boxes.** Direction comes from station signs, posters, gesture, light and the conductor's voice.
Citizens speak in short wordless sounds. Optional subtitles and a reading-size setting stay, for access.
The **menu is the metro map**, an object in the world: the route drawn as the true circulation. Lit stations
are places you have been. Settings live on the ticket machine.

### The story: "One Lap" (chosen 2026-12-28, bittersweet ending)

She is a new red cell on her first day, with about 120 days to live. He beat one enemy years ago and has waited
since in case it returns. He looks after her for one lap. Told without text boxes.

1. **First shift** (head office, the diaphragm, street, train). Head office sends him down as her escort and has him quietly read the samples on the doorsteps. Four workshops, four jars of used air, one shut house. *(built: `src/chapter.ts`)*
2. **First breath** (lungs). Carbon dioxide out, oxygen in, her coat turns bright. His key flickers at a shape in the crowd.
3. **The express** (left heart, aorta). Her first delivery lights up a dark street.
4. **The lights go out.** A virus hides inside lung houses. Patrols cannot tell which; his key can.
5. **Apart.** He leaves the bloodstream, she cannot. The player plays both.
6. **The last lap.** She is old, her coat worn. She is gently taken apart; her iron goes into a new courier on the same street. He holds out his hand.

## 5. Where each technique earns its place

| Technique | Where | Why there |
|---|---|---|
| Path-traced lightmaps (Blender Cycles) | All fixed scenery | The largest single step from "3D web page" to "real place" |
| Image-based lighting | Characters, wet and glass surfaces | Characters take the colour of the street they are in |
| Interior mapping | Tower windows | Thousands of rooms with depth for the cost of flat glass |
| Crepuscular rays | Gates opening, lung canopy | The beat of the heart arrives as light |
| Rayleigh scattering | Lungs only | The one place with air, so the one place with sky |
| Wave function collapse | District blocks | Streets that vary but always connect. Uses hand-designed pieces |
| Hydraulic erosion | Vessel floors, the plaque district | Flow really shapes vessel walls |
| Texture splatting | Ground: lining, plasma film, repaired scars | One surface with history |
| Quaternion rotation | Train on the track curve, camera, heads | No flips where the line loops over itself |
| Geometry clipmaps | Lung landscape, only if its horizon needs it | Pointless inside a tube |

## 6. How it is built

```
art/*.py  (Blender 5.1, no window)  ->  art/raw (full quality)  ->  art/pack.py  ->  public/world (small)  ->  src/ (three.js, TypeScript, Vite)
```

- **Every asset is a script.** A design change is an edit and a rebuild, and nothing is lost.
- **Blender does the slow, beautiful part** (modelling, unwrapping, path-traced light). The browser does the
  live part (characters, train, wet reflections, air, beat).
- One station in memory at a time. The tunnel between stations is the loading screen.
- One shared clock, the **heartbeat**, drives gates, lamps, crowd, music and camera.

Speed limits, on this laptop's RTX at 1920x1200: 60 fps on battery, 16 ms per frame with 5 ms spare; under
300 draw calls and 1.5 M triangles in view; 25 MB for the first station, 12 MB for each one after.

## 7. Making it huge and keeping it light

Measured 28 December 2026 with `tools/limits.html` at 1920x1200, by the chips' own timers (one graphics chip can be ten times slower than the other, so the Intel one decides).

| The same 20,000 houses and 20,000 people | Intel UHD | RTX 5060 |
|---|---|---|
| all drawn in full, 27.7 M triangles | 75 ms | 3.7 ms |
| rich near, plain far, 3.5 M triangles, 7 draws | 9.8 ms | 0.6 ms |

- **Build from a kit, never as one baked piece.** Today every triangle is unique, at about 6 bytes each: 15 MB buys 2.3 M triangles. A kit piece is downloaded once and stood up thousands of times.
- **Today's far versions are too heavy**: they keep 61-78 % of the triangles. Target 25 %, 5 %, then under 1 % or a flat picture.
- **Swap when the change is smaller than a pixel**, so quality near the eye never drops.
- **Stay on WebGL.** WebGPU in three.js is still slower with many separate objects.
- **The lens effects are the other half of the bill** on Intel: 10.8 ms at 1920x1200, 6.4 at 1536x960, 3.4 at 1152x720 (what the game uses there now, 18 ms a frame in all). City plus lens at full size is about 21 ms, so the lens has to get cheaper before Intel can run sharper.
- Budget in view on Intel: under 3.5 M triangles, under 200 draws. First screen under 10 MB, each district under 6 MB, whole world under 60 MB (GitHub Pages: 1 GB site, 100 GB a month).

### What was built: the city view

- `art/city.py`: 15 pieces (houses, landmarks, ribs, bridges, boats), three levels of detail each, 3.2 MB in all. `art/terrace.py`: the terrace, 2.3 MB.
- `src/city.ts` lays the city out in the browser: 16 long avenues, staggered cross streets, every block shaped like a cell of the vessel's lining, with a
  landmark where the nucleus would be. A chart of shade, street light and depth is computed once and every shader reads it. Each heartbeat runs through the city as a wave of light.
- The crowd is our own courier and guardian: their walk is written into a texture, so the graphics chip moves everyone. Beyond 230 m on weak chips they are not drawn.
- `src/faraway.ts`, weak chips only: the far city is painted once all round from one fixed spot, then only looked up. It is never repainted, so nothing catches up in jumps.
  Anything new that stands still and far away belongs in it (`shade()` + `PAINT`).
- Measured on the Intel chip at 1152 x 720, graphics time alone: about 220 ms before the painting, 21 to 26 ms after; the street takes 18 ms.

### The look of the city (changed 2026-12-28)
Cheerful reds with real-looking materials. A first try with grey limestone and dim light was rejected as "dark and gloomy"; the first version was too bright and too smooth.
- The heart is a tricuspid valve: three flaps that part and close on the beat, light only in the gap. Keep it dim enough to look at.
- Walls are cut stone or crumbling plaster, roofs are slates (`stones`, `render`, `slates` in `art/textures.py`), coloured per house in `kitMaterial` (src/city.ts).
- The terrace has its own grade: `lens.plain = 1` (less glow, more exposure). Street and ride keep theirs.
- Cost: about 4 ms more per frame on the Intel chip (26.9 to 30-34 ms, same session), in the house shader. Fewer texture reads and avoiding textureGrad did not help.

### Speed and sharpness on weak chips (2026-12-28)
- `src/lens.ts` `weave`: each frame is drawn small and shifted by part of a pixel, then laid over the last screen picture, moved to where things are now. People and the carriage have their own movement (`lens.people`, `lens.carriage`): anything new and large that moves fast needs the same, or it will smear.
- It counts in real pixels (`gl_FragCoord`), never `vUv`: canvas and copy can differ by a rounded-off row, which smears the picture vertically.
- `clock` in `src/main.ts` times the graphics chip and changes the drawn size (`share`); when the smallest is not enough, `full` makes the canvas 14% smaller too.
- No focus blur on weak chips in the street (`lens.soft`): the soft copy is so small there that everything far looked broken. `weave` takes the nearest depth around each spot, so outlines stay with their owner.
- `art/pack.py`: thin things (terrace `lime`, `vein`, `iron`) need small simplification sizes, or balusters melt together.
- Test pages must call `stage.show()`, not `lens.render()`: only the former picks each block's detail.
- Measured on the Intel chip, on battery in the Silent power plan, 1920x912 window: terrace about 55 fps, street 60, ride about 55. RTX, same battery: terrace about 45, street 50 to 60.

### The street crowd and chapter 1 (2026-12-28)
- `src/crowd.ts` bakes each walking body once (`bodies()`), shared by street and city. In the street every person steers on the processor: towards the heart, round each other, round `SOLID` and round the two leads.
- **Their places go over as uniforms, never as instanced buffers rewritten each frame**: 18 small buffer updates cost 3 ms on the Intel chip.
- Crowd pixels write alpha 0, which tells `weave` that they move by themselves. Whoever stands between the camera and him turns to gauze.
- Bright red is hers alone; other coats are dusky. Nobody wears blue: blood is never blue.
- Measured on Intel, battery: street 55 to 58 fps with the crowd, 47 when running, which costs about 2.7 ms.

### The market in the diaphragm, and chapter 1 as a story (2026-12-28, evening)
The jars used to stand about in the street without a reason. Now they come from workshops that burn oxygen, in the muscle that pulls every breath.

| Shop | Organelle | What happens there |
|---|---|---|
| Bakery | Mitochondrion | Pull the stuck damper: the fire takes the oxygen, the jar turns purple. Gives bread (energy) for the rope yard |
| Rope yard | Muscle fibres | No bread, no pull. With bread they heave, wind goes through the market, somebody breathes |
| Weaver | Ribosome | Her pattern (the message from the nucleus) blew away to the spice stall |
| Sorting office | Golgi | A parcel came without a label, from the end house |
| The end house | A cell with a virus in it | Its cup shows a green piece that is nobody's (MHC class I). His key glows |

- `art/lanes.py` builds it, `src/lanes.ts` runs it. A light bake only counts on the side a wall faces: use `facing()`, or a wall goes black. `behind()` closes the seams between houses.
- `art/cast.py`, `src/cast.ts`: chief (dendritic cell), baker, weaver, sorter, foreman, on the bodies of the two leads.
- `src/ink.ts`: brushed letters, speech bubbles, captions, key prompts, the ticket and its stub. No HTML text boxes.
- `src/chapter.ts`: scenes are generator functions, `yield` = next frame. Shops can be done in any order, but the ropes need bread and the weaver her pattern. The gate opens with four jars and the end house done.
- Over the roofs stands the real city: a cube picture taken once from above the terrace (`paint` in `src/main.ts`).
- Loading: terrace first (the briefing plays meanwhile), then market, street, line. `?at=lanes`, `?at=street`, `?at=terrace` go straight there without the opening.
- Intel chip, 1536 x 730 at 1.25: 52 to 72 frames a second in the market, about 49 during the opening, with one hitch of about a quarter second while files load.

### The big market, the bike, the map, the plain story (2026-12-28, night)
Asked for: no anatomy knowledge needed, a town that looks big and curls up at the sides, wide streets, a bike, far-apart jobs, a corner map, slower words, a ticket that flies in, a preface.
- **Layout** (`art/lanes.py`): about 180 by 180 m, main roads 6 to 10 m wide, jobs 25 to 90 m apart, a hill at the start for the view. About 1,000 plain houses (`roofs`) fill the land behind the streets.
- **The bend**: nothing is modelled bent. `ROLL` in `src/air.ts` lifts every point by its sideways distance from the player (`air.roll`, radius 190 m), in the shaders only, so walking and collisions stay flat. Anything new that stands in the market needs `rolled()` in its vertex shader, and `rolled()` in JS for labels.
- **Bike** (`art/bike.py`, `src/bike.ts`): W, S, A, D, Shift, E. Both ride; slides along walls, stops against them.
- **Map** (`src/map.ts`): corner map turning with the camera, big map on M, metres to go, red arrows on the road. The way comes from a flood over the walkable ground. It must be summed in 64-bit numbers, or tracing the way back never matches.
- **Story**: plain words in the bubbles; the science sits on a card the first time each person speaks ("In your body: ..."). Words appear one by one and nothing moves on until SPACE.
- **Opening** (`src/opening.ts`): the ticket flies, the gust slaps it on the glass, SPACE turns it over for six drawn cards.
- `city.update()` must run before the market's sky picture is taken, or weak chips get an empty sky.
- `Bond`: a moment (pat, wait) is dropped when a scene or the bike starts, or it blocks every prompt.
- Measured alone on the Intel chip, 1536 x 730 at 1.25: hill 50, riding 56, rope yard 60 frames a second; slowest 1 in 100 frames under 25 ms. Download 69 MB in all.

## 8. Order of work

Each step ends with somebody looking at it. A no means we stay on that step.

1. **The courier and the guardian on one street corner**, at final quality. Decides the art style. *(built)*
2. **First ride**: the train, the pulmonary gate, arrival at the Lungs. *(built; the oxygen swap moved to step 3)*
3. **The oxygen swap, the metro map menu**, sound, the walk around a full Lungs block.
4. **The heart**: stations 2, 3, 5, 6.
5. **Aorta, Muscle, Brain, Vena Cava**, then one whole lap with its story.

## 9. What could go wrong

- **Characters look generated.** The most likely failure. That is why they are step 1 and alone.
- **It grows without finishing.** Each station has to be playable by itself.
- **It looks good only on this laptop.** Lightmaps cost almost nothing to show, so weaker machines lose
  reflections and air first, never the light.

## Less talk, more to do (2026-12-28)

- **Text.** One to three short lines a scene. `ink.ts` writes a whole line in 0.34 s and leaves it still; it goes by itself after a reading time, Space goes on at once. What somebody is in the body comes on a card at the side while riding (`album()` in `chapter.ts`), never during a scene.
- **The player's heart.** `air.beat` = (seconds per beat, start of one, extra strength). The last preface card (`Back.tap` in `opening.ts`) sets it from six taps; Enter skips. Everything that pulses reads `beat()` / `beatPhase()`; nothing else may hold a tempo.
- **Jobs.** `work()` in `chapter.ts`: press E, twice as good on the beat, cannot be failed. Used by the bellows and the ropes. `beads.ts` is the bead maker's bench (keys 1 to 3 or the mouse; shapes differ as well as colours).
- **Sound.** `sound.ts`, all computed at the first key press, nothing downloaded. Music plays two notes to a heartbeat, drums come in with the bike. The page waits for "Press any key" because browsers are silent until then. `sound.probe()` and `sound.tap()` measure it.
- **Publishing.** `npm run build`, then push `dist` (with `.nojekyll`) to the `gh-pages` branch. No workflow.

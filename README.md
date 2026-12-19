[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/nko454168-hash/starlight-runway/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/nko454168-hash/starlight-runway/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

# Starlight Runway — Full 3D Flight

An original flight game for the make.fun bounty "Make the best flight game".

[Make the best flight game bounty on make.fun](https://make.fun/bounty/best-flight-game-20261219-1200)

A true 3D jet over a dusk archipelago, rendered with Three.js (MIT, inlined
into the single HTML file — no network, no build step, no external assets):
procedural island terrain with snow-capped peaks, a shader ocean with sun
glint, 3D cloud clusters, a lit runway with PAPI lights, control tower,
hangars, village houses, a rotating lighthouse beam, instanced pine forests,
soft shadows and ACES tone mapping.

The aircraft is a modeled twin-engine jet: lathe-profile fuselage, glass
canopy with clearcoat, swept extruded wings with winglets, tailplane and fin,
spinning intake fans, afterburner flames, nav lights and strobes, wingtip
contrails. Chase camera with speed-sensitive FOV; press **C** for cockpit or
far camera.

## Mission

Take off from runway 36, thread **12 glowing golden rings** around the
islands before the 3-minute clock runs out, chain them fast to build a combo
multiplier, then return and land. Landing quality (sink rate, centerline,
touchdown speed) earns a bonus and an S/A/B/C grade.

## Authentic HUD

Green-phosphor aviation symbology projected over the 3D scene:

- Pitch ladder with roll compensation and bank scale
- Flight-path vector and waterline symbol
- Airspeed tape (left, knots) and altitude tape (right, feet)
- Heading tape (top) with boxed digital readout
- AOA, G-load, throttle, Mach, AGL and vertical-speed readouts
- Stall and PULL UP warnings
- Attitude indicator (artificial horizon) and moving minimap with ring markers
- Next-ring steering cue with range, plus a light beacon on the active ring

## Controls

Open `game/index.html` in a desktop browser.

- **Shift / W** — throttle up · **Ctrl / S** — throttle down
- **↓ / ↑** — pull up / push down (flight-stick style)
- **← / →** — bank · **A / D** — rudder
- **Space** — air brake / wheel brake
- **C** — camera (chase / cockpit / far) · **P** — pause · **M** — mute · **R** — restart

Sound is fully synthesized with WebAudio: engine, wind, ring chimes, stall
warning and the landing fanfare. No audio files.

## Entry checklist

- [x] `vendor/makefun-game.ts` copied unchanged from the official kit
- [x] Root `main.ts` per the kit template (Node 22)
- [x] 4 real screenshots in `screenshots/`
- [x] Public GitHub repo created after the bounty opened
- [ ] Transcript bundle via the official kit CLI
- [ ] Submit from the owner's make.fun account before the deadline

License: MIT (see LICENSE). Three.js is MIT-licensed by its authors and is
inlined with its license notice retained in `game/index.html`.

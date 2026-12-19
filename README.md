# Starlight Runway — Golden Hour Flight

An original flight game for the make.fun bounty "Make the best flight game"
(https://make.fun/bounty/best-flight-game-20261219-1200).

Golden hour over a procedurally generated archipelago: rolling green hills,
sandy shores, a glittering lagoon, snow-capped rim mountains, drifting cloud
layers and a low sun — all rendered in a single self-contained HTML file with
zero external assets.

## Mission

Thread **8 golden rings** before the 3-minute light fades, chain them fast to
build a combo multiplier, then return and land on the island runway. Landing
quality (sink rate + centerline accuracy) earns a bonus and an S/A/B/C rank.

## Authentic HUD

A green-phosphor aviation HUD is projected over the scene:

- Pitch ladder with roll compensation and bank scale
- Flight-path vector and waterline symbol
- Airspeed tape (left, knots) and altitude tape (right, feet AGL)
- Heading tape (top) with boxed digital readout
- AOA, G-load and vertical-speed readouts, stall warning
- Attitude indicator (artificial horizon) and moving minimap with ring markers
- Next-ring steering cue with range

## Controls

Open `game/index.html` in a desktop browser. No network, no build step.

- **A / D** or **← / →** — bank and turn
- **W / S** or **↑ / ↓** — pitch (climb / dive)
- **Shift** — boost · **Space** — brake
- **P** — pause · **M** — mute

Sound is fully synthesized with WebAudio: engine, wind, ring chimes and the
landing fanfare. No audio files.

## Entry checklist

- [x] `vendor/makefun-game.ts` copied unchanged from the official kit
- [x] Root `main.ts` per the kit template (Node 22)
- [x] 4 real screenshots in `screenshots/`
- [x] Public GitHub repo created after the bounty opened
- [ ] Transcript bundle via the official kit CLI
- [ ] Submit from the owner's make.fun account before the deadline

License: MIT (see LICENSE).

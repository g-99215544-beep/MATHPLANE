# MATHPLANE — CLAUDE.md

## Project Overview

**VOID RIFT** — roguelite shoot-em-up (shmup) game, single-file browser game.

- Stack: pure HTML5 Canvas + vanilla JavaScript, no frameworks, no build tools
- Entry point: `index.html` (entire game lives here, ~700 lines)
- Language mix: Malay UI text (in-game labels, HUD, menus) + English code

## Architecture

Single `<canvas>` element rendered via `requestAnimationFrame` loop.

**Game states** (`ST`): `TITLE → PLAYING → UPGRADE → GAMEOVER / VICTORY`

**Key classes:**
- `Player` — movement (WASD/arrows/touch), auto-fire, laser cannon, shield, upgrades
- `Enemy` (types: `basic`, `fast`, `tank`, `zigzag`, `sniper`) — scale HP with wave number
- `Boss` — 2-phase final boss, appears after wave 8
- `PBullet` / `EBullet` — player/enemy projectiles
- `LaserBeam` — instant-damage column weapon
- `ExpCrystal` — collectible, triggers level-up → upgrade screen
- `Particle` — visual-only burst effect

**Wave system:** 8 waves (`MAX_WAVE=8`), boss spawns after all 8 complete.

**Upgrade system:** Weighted rarity (common 55, rare 30, epic 12, legendary 3). Pool defined in `UPGRADES` array. `pickUpgrades()` selects 3 choices on level-up.

## Canvas & Rendering

- Base resolution: 480×720, scaled to viewport with `Math.min` scale
- `pixelated` image-rendering for crisp pixel art feel
- Draw order: stars → laser beams → particles → crystals → enemies → boss → bullets → player → HUD → upgrade overlay → scanlines → vignette

## Audio

Web Audio API via `snd(type)` helper. Sounds: `shoot`, `laser`, `explo`, `hurt`, `crystal`, `levelup`, `upgrade`, `boss`, `victory`, `shield`.

## Controls

- Desktop: WASD / Arrow keys to move, auto-fire
- Mobile: Touch + drag to move, tap upgrade cards
- Click/Enter: start game from title/gameover/victory screens

## Development Notes

- All code in one file — edit `index.html` directly
- No module system, no imports — everything is global
- Test by opening `index.html` in a browser
- Malay strings are intentional (game targets Malay-speaking audience)

## Session Log

| Date | Changes |
|------|---------|
| 2026-04-19 | Initial CLAUDE.md created |

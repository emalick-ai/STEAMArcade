# STEAMArcade
MakeCode for Microbit and MakeCode Arcade collaboration
# STEAM Arcade

A retro 2D game engine for **MakeCode for BBC micro:bit (V2)** that runs on any
**MakeCode Arcade display shield**. It is built on top of the official
[display-shield extension](https://github.com/microbit-apps/display-shield), so you keep every
normal micro:bit block (accelerometer, light, temperature, sound, radio, pins...) and add
sprites, scenes, scrolling tilemaps, scoring, 4-channel retro sound and sensor-driven game control.

| Target | Screen | Input | Sound |
|---|---|---|---|
| micro:bit V2 + Arcade display shield (or the built-in simulator) | 160×120, 16 colors | D-pad, A, B, menu (+ tilt) | 4 queued channels mixed by the V2 speaker |

## Add it to a project

1. Open https://makecode.microbit.org and start a new project.
2. **Extensions** → paste the URL of the GitHub repository that holds these files → select **steam-arcade**.
   (The display-shield extension is installed automatically as a dependency.)
3. The color-screen simulator appears; keyboard arrows = D-pad, `A`/`B` keys = A/B buttons.

## Toolbox categories

| Category | What it does |
|---|---|
| **Game** | `on game update`, `on game update every ms`, `splash`, `game over win/lose`, game time |
| **Sprites** | create sprites & projectiles, position/velocity/acceleration/friction, follow, say, destroy with burst/sparkle effects, flip, kinds, flags (stay in screen, bounce, ghost, invisible, auto-destroy, HUD), overlap/created/destroyed events, gallery art |
| **Scene** | background color/image, camera follow, center camera, camera shake, particle bursts, frame rate |
| **Tilemap** | level maps, tile pictures, walls, read/change tiles, place sprites on tiles, tile-overlap & wall-hit events |
| **Controller** *(added to the shield's category)* | `move sprite with buttons`, D-pad direction reporters |
| **Info** | score, life (hearts), countdown timer — drawn on screen automatically |
| **Arcade Sound** | 9 retro effects, sweep tones with 5 waveforms, note-name melodies, 4 channels |
| **STEAM** | read any sensor, scale values, tilt-to-move, light-sensor day/night, live bar meters, live scrolling graph |

## Building levels: the tilemap is a picture

MakeCode Arcade's tilemap editor only exists in the Arcade editor, so STEAM Arcade uses an approach
that works with the micro:bit image editor: **draw your level as a small picture where each pixel is one tile.**

* `set tilemap to [image]` — open the image editor, resize it (20×15 = exactly one screen of 8×8 tiles;
  40×15 or 60×30 for scrolling worlds) and paint.
* Each **color** is a tile type. Transparent = empty.
* `set tile color [green] to image [grass]` — give a color a pixel-art tile (otherwise it is drawn as a solid block of that color).
* `set tile color [gray] as wall [on]` — solid tiles that sprites can't pass through.
* `on [player] overlaps tile color [yellow] at column row` — coins, lava, doors, goals.
* `set tile at column row to color 0` — remove a tile (collect a coin).

## Sprite art

Every image slot opens the micro:bit image editor (16 colors). Ready-made art is available with the
**gallery art** block (hero, alien, robot, rocket, asteroid, coin, gem, heart, star, laser, flag,
atom, gear, light bulb, beaker, and brick/grass/stone/water/lava tiles), or as `steamArt.hero`, etc. in JavaScript.

## Sound

The engine has four sound channels. Each channel plays its own queue, so a melody on channel 1 keeps
going while jump and coin effects play on channels 2-4 (`auto` picks a free channel). Melodies use note
names: `"C4 E4 G4 C5:2 - G4"` (`-` = rest, `:2` = two beats). Sound plays through the micro:bit V2's
speaker/sound output.

## Example (JavaScript)

```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(steamArt.rocket, SpriteKind.Player)
controller.moveSprite(mySprite)
mySprite.setFlag(SpriteFlagOpt.StayInScreen, true)
info.setLife(3)

arcade.onUpdateInterval(800, function () {
    let rock = sprites.createProjectileFromSide(steamArt.asteroid, 0, 40)
    rock.setKind(SpriteKind.Enemy)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sprites.createProjectileFromSprite(steamArt.laser, mySprite, 0, -120)
    arcadeSound.play(RetroSound.Laser)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprite.destroy()
    otherSprite.destroy(DestroyEffect.Burst)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy(DestroyEffect.Burst)
    scene.cameraShake(4, 300)
    info.changeLifeBy(-1)
})
// STEAM option: steer by tilting the micro:bit instead of the D-pad
// steam.moveWithTilt(mySprite, 80, TiltAxes.Horizontal)
// STEAM: a live light meter at the bottom of the screen
arcade.onUpdateInterval(250, function () {
    steam.showMeter(1, "LIGHT", steam.read(SteamSensor.Light), 0, 255, 5)
})
```

`test.ts` contains a complete scrolling platformer (gravity, jumping, coins, lava, a stompable enemy,
countdown, light meter and background music).

## Classroom ideas

* **Physics:** change gravity (`ay`), jump speed (`vy`) and friction and graph the results with `plot`.
* **Data science:** plot temperature/sound/light live while the game runs.
* **Engineering design:** tilt-controlled "lander" games tuned with acceleration values.
* **Art:** pixel-art character sheets and tile sets; levels drawn as pixel pictures.
* **Music:** compose 4-part chiptune loops with the channel blocks.

## Notes and limits

* Requires a **micro:bit V2** (the display-shield extension does not support V1).
* Collision is bounding-box based; tile events use the tile under the sprite's center.
* `on ... hits wall` and tile-overlap events run every frame while touching.
* Game over shows a win/lose panel; pressing A restarts the micro:bit.

## License

MIT


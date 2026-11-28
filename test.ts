// STEAM Arcade demo: a scrolling platformer that also uses micro:bit sensors.
// (Test files are not included when STEAM Arcade is added as an extension.)

arcade.splash("STEAM Arcade", "A = jump")

scene.setBackgroundColor(9)
steam.dayNightBackground(9, 8, 40)

// ---- Level: each pixel of this 40x15 picture is one 8x8 tile
tiles.setTileSize(TileScale.Eight)
tiles.setTilemap(bmp`
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5 . 5 . . . . . b
    b . . . . . . . . . . . . . . . 5 . 5 . . . . . . . . . . . b b b b b . . . . b
    b . . . . . . 5 5 . . . . . . b b b b b . . . . . . . . . . . . . . . . . . . b
    b . . . . . b b b b . . . . . . . . . . . . . 5 . . . . . . . . . . . . . . . b
    b . . . . . . . . . . . . 5 . . . . . . b . 7 7 7 . . 5 . . . . . . . . . . . b
    b . . . . . . . . . . . . . . . . . . . b . . . . . . . . . . . . . . . . 6 . b
    b . . . . . . . . . . . . . . . . . . . b . . . . . . . . . . . . . . . 5 6 . b
    b 7 7 7 7 7 7 7 7 7 7 7 2 2 7 7 7 7 7 7 7 7 7 7 7 7 2 2 7 7 7 7 7 7 7 7 7 7 7 b
    b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b b
`)
tiles.setTileImage(7, steamArt.tileGrass)
tiles.setTileImage(11, steamArt.tileStone)
tiles.setTileImage(2, steamArt.tileLava)
tiles.setTileImage(5, steamArt.coin)
tiles.setWall(7, true)
tiles.setWall(11, true)

// ---- Player
let mySprite = sprites.create(steamArt.hero, SpriteKind.Player)
tiles.placeOnTile(mySprite, 2, 11)
mySprite.setProp(SpriteProp.AY, 350) // gravity
controller.moveSprite(mySprite, 70, 0) // left/right only
scene.cameraFollowSprite(mySprite)
info.setScore(0)
info.setLife(3)

controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.isHitting(CollisionSide.Bottom)) {
        mySprite.setProp(SpriteProp.VY, -170)
        arcadeSound.play(RetroSound.Jump)
    }
})

// ---- Tiles: coins, lava and the goal
tiles.onOverlapTile(SpriteKind.Player, 5, function (sprite, column, row) {
    tiles.setTileAt(column, row, 0)
    info.changeScoreBy(1)
    arcadeSound.play(RetroSound.Coin)
})
tiles.onOverlapTile(SpriteKind.Player, 2, function (sprite, column, row) {
    scene.cameraShake(3, 300)
    arcadeSound.play(RetroSound.Hit)
    tiles.placeOnTile(sprite, 2, 11)
    info.changeLifeBy(-1)
})
tiles.onOverlapTile(SpriteKind.Player, 6, function (sprite, column, row) {
    info.changeScoreBy(info.countdown())
    arcade.gameOver(GameResult.Win)
})

// ---- Enemy that patrols back and forth
let alien = sprites.create(steamArt.alien, SpriteKind.Enemy)
tiles.placeOnTile(alien, 17, 11)
alien.setVelocity(30, 0)
alien.setFlag(SpriteFlagOpt.BounceOnWall, true)

sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (sprite.prop(SpriteProp.VY) > 0 && sprite.y < otherSprite.y) {
        // stomp!
        otherSprite.destroy(DestroyEffect.Burst)
        sprite.setProp(SpriteProp.VY, -120)
        info.changeScoreBy(5)
        arcadeSound.play(RetroSound.Explosion)
    } else {
        sprite.say("Ouch!", 800)
        tiles.placeOnTile(sprite, 2, 11)
        info.changeLifeBy(-1)
    }
})

// ---- STEAM: live light meter + 60 second timer
info.startCountdown(60)
arcade.onUpdateInterval(250, function () {
    steam.showMeter(1, "LIGHT", steam.read(SteamSensor.Light), 0, 255, 5)
})

// ---- Background music on channel 1 (effects use the other channels)
arcade.onUpdateInterval(500, function () {
    if (arcadeSound.isIdle(SoundChannel.One))
        arcadeSound.playMelody("C4 E4 G4 E4 F4 A4 C5:2 - G4 E4 C4:2 -", 180, WaveShape.Triangle, SoundChannel.One)
})

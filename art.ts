/**
 * STEAM Arcade art gallery — ready-made pixel art for sprites and tiles.
 * Use them in JavaScript as steamArt.hero, steamArt.tileBrick, ... or open the
 * image editor and pick them from the Gallery tab.
 */
namespace steamArt {
    /** player character (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const hero = bmp`
        . . . . . . . . . . . . . . . .
        . . . . . f f f f . . . . . . .
        . . . . f 5 5 5 5 f . . . . . .
        . . . f 5 5 5 5 5 5 f . . . . .
        . . . f 5 f 5 5 f 5 f . . . . .
        . . . f 5 5 5 5 5 5 5 f . . . .
        . . . . f 5 2 2 2 f 5 f . . . .
        . . . . . f f f f f f . . . . .
        . . . . f 8 8 8 8 8 8 f . . . .
        . . . f 8 f 8 8 8 8 f 8 f . . .
        . . . f d f 8 8 8 8 f d f . . .
        . . . . f f 8 8 8 8 f f . . . .
        . . . . . f 8 f f 8 f . . . . .
        . . . . . f 8 f f 8 f . . . . .
        . . . . f f e f . f e f f . . .
        . . . . f f f . . f f f . . . .
    `

    /** enemy alien (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const alien = bmp`
        . . . . . . . . . . . . . . . .
        . . . . . f . . . . f . . . . .
        . . . . . . f . . f . . . . . .
        . . . . . f f f f f f . . . . .
        . . . . f 7 7 7 7 7 7 f . . . .
        . . . f 7 7 7 7 7 7 7 7 f . . .
        . . . f 7 f f 7 7 f f 7 f . . .
        . . . f 7 f 1 7 7 1 f 7 f . . .
        . . . f 7 7 7 7 7 7 7 7 f . . .
        . . . . f 7 f 7 7 f 7 f . . . .
        . . . . . f 7 7 7 7 f . . . . .
        . . . . f f 7 f f 7 f f . . . .
        . . . f 7 f . f f . f 7 f . . .
        . . . f f . . . . . . f f . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** friendly robot (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const robot = bmp`
        . . . . . . . 2 . . . . . . . .
        . . . . . . . f . . . . . . . .
        . . . . f f f f f f f f f . . .
        . . . . f b b b b b b b f . . .
        . . . . f b 9 9 b 9 9 b f . . .
        . . . . f b 9 9 b 9 9 b f . . .
        . . . . f b b b b b b b f . . .
        . . . . f b b 1 1 1 b b f . . .
        . . . . f f f f f f f f f . . .
        . . . f f 6 6 6 6 6 6 6 f f . .
        . . f b f 6 6 5 5 5 6 6 f b f .
        . . f b f 6 6 6 6 6 6 6 f b f .
        . . . f . f 6 6 6 6 6 f . f . .
        . . . . . f b f . f b f . . . .
        . . . . . f b f . f b f . . . .
        . . . . f f f . . . f f f . . .
    `

    /** rocket ship (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const rocket = bmp`
        . . . . . . . f f . . . . . . .
        . . . . . . f 2 2 f . . . . . .
        . . . . . f 2 2 2 2 f . . . . .
        . . . . . f 1 1 1 1 f . . . . .
        . . . . . f 1 9 9 1 f . . . . .
        . . . . . f 1 9 9 1 f . . . . .
        . . . . . f 1 1 1 1 f . . . . .
        . . . . . f 1 1 1 1 f . . . . .
        . . . . f f 1 1 1 1 f f . . . .
        . . . f 2 f 1 1 1 1 f 2 f . . .
        . . . f 2 f 1 1 1 1 f 2 f . . .
        . . . f f . f f f f . f f . . .
        . . . . . . 4 5 5 4 . . . . . .
        . . . . . . 4 5 5 4 . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** asteroid (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const asteroid = bmp`
        . . . . . . . . . . . . . . . .
        . . . . . . f f f f f . . . . .
        . . . . f f b b b b b f f . . .
        . . . f b b b c b b b b b f . .
        . . f b b b b b b b c b b f . .
        . . f b c b b b b b b b b b f .
        . f b b b b b b b b b b b b f .
        . f b b b b c c c b b b c b f .
        . f b b b b c c c b b b b b f .
        . f b c b b b b b b b b b f . .
        . . f b b b b b b c b b b f . .
        . . f b b b b b b b b b f . . .
        . . . f f b b c b b b f . . . .
        . . . . . f f f b b f . . . . .
        . . . . . . . . f f . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** coin (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const coin = bmp`
        . . f f f f . .
        . f 5 5 5 5 f .
        f 5 5 4 4 5 5 f
        f 5 4 5 5 5 5 f
        f 5 4 5 5 5 5 f
        f 5 5 4 4 5 5 f
        . f 5 5 5 5 f .
        . . f f f f . .
    `

    /** gem (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const gem = bmp`
        . . f f f f . .
        . f 9 1 1 9 f .
        f 9 9 9 9 9 9 f
        f 6 9 6 9 6 9 f
        . f 6 9 6 9 f .
        . . f 6 6 f . .
        . . . f f . . .
        . . . . . . . .
    `

    /** heart (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const heart = bmp`
        . f f . . f f .
        f 2 2 f f 2 2 f
        f 2 1 2 2 2 2 f
        f 2 2 2 2 2 2 f
        . f 2 2 2 2 f .
        . . f 2 2 f . .
        . . . f f . . .
        . . . . . . . .
    `

    /** star (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const star = bmp`
        . . . f f . . .
        . . . f 5 f . .
        f f . f 5 . f f
        f 5 5 5 5 5 5 f
        . f 5 5 5 5 f .
        . f 5 f f 5 f .
        f 5 f . . f 5 f
        f f . . . . f f
    `

    /** laser bolt (6x3) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const laser = bmp`
        . 2 2 2 2 .
        2 1 1 1 1 2
        . 2 2 2 2 .
    `

    /** goal flag (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const flag = bmp`
        . . . f f . . . . . . . . . . .
        . . . f f 7 7 7 7 7 . . . . . .
        . . . f f 7 7 7 7 7 7 7 7 7 . .
        . . . f f 7 7 7 7 7 7 7 7 . . .
        . . . f f 7 7 7 7 7 7 7 . . . .
        . . . f f 7 7 7 7 7 7 . . . . .
        . . . f f 7 7 7 7 . . . . . . .
        . . . f f . . . . . . . . . . .
        . . . f f . . . . . . . . . . .
        . . . f f . . . . . . . . . . .
        . . . f f . . . . . . . . . . .
        . . . f f . . . . . . . . . . .
        . . . f f . . . . . . . . . . .
        . . f f f f . . . . . . . . . .
        . f f f f f f . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** STEAM atom (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const atom = bmp`
        . . . . . . . 9 9 . . . . . . .
        . . . . . . 9 . . 9 . . . . . .
        . 9 9 9 9 . 9 . . 9 . 9 9 9 9 .
        9 . . . . 9 9 9 9 9 9 . . . . 9
        . 9 . . . 9 . 9 9 . 9 . . . 9 .
        . . 9 . 9 . . 9 9 . . 9 . 9 . .
        . . . 9 9 . 2 2 2 2 . 9 9 . . .
        . . . 9 . 2 2 2 2 2 2 . 9 . . .
        . . . 9 . 2 2 2 2 2 2 . 9 . . .
        . . . 9 9 . 2 2 2 2 . 9 9 . . .
        . . 9 . 9 . . 9 9 . . 9 . 9 . .
        . 9 . . . 9 . 9 9 . 9 . . . 9 .
        9 . . . . 9 9 9 9 9 9 . . . . 9
        . 9 9 9 9 . 9 . . 9 . 9 9 9 9 .
        . . . . . . 9 . . 9 . . . . . .
        . . . . . . . 9 9 . . . . . . .
    `

    /** STEAM gear (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const gear = bmp`
        . . . . . . b b b b . . . . . .
        . . . . . . b b b b . . . . . .
        . . b b . b b b b b b . b b . .
        . . b b b b b b b b b b b b . .
        . . . b b b b b b b b b b . . .
        . . b b b b b . . b b b b b . .
        b b b b b b . . . . b b b b b b
        b b b b b . . . . . . b b b b b
        b b b b b . . . . . . b b b b b
        b b b b b b . . . . b b b b b b
        . . b b b b b . . b b b b b . .
        . . . b b b b b b b b b b . . .
        . . b b b b b b b b b b b b . .
        . . b b . b b b b b b . b b . .
        . . . . . . b b b b . . . . . .
        . . . . . . b b b b . . . . . .
    `

    /** STEAM light bulb (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const bulb = bmp`
        . . . . . . . . . . . . . . . .
        . . . . . f f f f f f . . . . .
        . . . . f 5 5 5 5 5 5 f . . . .
        . . . f 5 5 5 1 1 5 5 5 f . . .
        . . . f 5 5 1 5 5 5 5 5 f . . .
        . . . f 5 5 5 5 5 5 5 5 f . . .
        . . . f 5 5 5 5 5 5 5 5 f . . .
        . . . . f 5 5 5 5 5 5 f . . . .
        . . . . . f 5 5 5 5 f . . . . .
        . . . . . f b b b b f . . . . .
        . . . . . f b b b b f . . . . .
        . . . . . f b b b b f . . . . .
        . . . . . . f f f f . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** STEAM beaker (16x16) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="steam"
    export const beaker = bmp`
        . . . . . . . . . . . . . . . .
        . . . . . f f f f f f . . . . .
        . . . . . . f 1 1 f . . . . . .
        . . . . . . f 1 1 f . . . . . .
        . . . . . . f 1 1 f . . . . . .
        . . . . . f 1 1 1 1 f . . . . .
        . . . . f 1 1 1 1 1 1 f . . . .
        . . . . f 7 7 7 7 7 7 f . . . .
        . . . f 7 7 1 7 7 7 7 7 f . . .
        . . . f 7 7 7 7 7 7 1 7 f . . .
        . . f 7 7 7 7 7 7 7 7 7 7 f . .
        . . f 7 7 1 7 7 7 7 7 7 7 f . .
        . . f f 7 7 7 7 7 7 7 7 f f . .
        . . . f f f f f f f f f f . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `

    /** brick wall tile (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="tile"
    export const tileBrick = bmp`
        e e e e 2 e e e
        e e e e 2 e e e
        2 2 2 2 2 2 2 2
        e 2 e e e e e 2
        e 2 e e e e e 2
        2 2 2 2 2 2 2 2
        e e e e 2 e e e
        e e e e 2 e e e
    `

    /** grass ground tile (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="tile"
    export const tileGrass = bmp`
        7 7 7 7 7 7 7 7
        7 7 7 7 e 7 7 7
        e 7 e 7 e e e 7
        e e e e e e e e
        e e e d e e e e
        e e e e e e d e
        e d e e e e e e
        e e e e e e e e
    `

    /** stone tile (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="tile"
    export const tileStone = bmp`
        b b b b b b b c
        b b b b b b b c
        b b c b b b b c
        b b b b b b b c
        b b b b b c b c
        b b b b b b b c
        b b b b b b b c
        c c c c c c c c
    `

    /** water tile (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="tile"
    export const tileWater = bmp`
        9 9 9 9 9 9 9 9
        9 6 9 9 9 9 6 9
        6 6 6 6 6 6 6 6
        8 8 6 6 6 6 6 8
        8 8 8 8 8 8 8 8
        8 6 8 8 8 8 8 8
        8 8 8 8 8 8 6 8
        8 8 8 8 8 8 8 8
    `

    /** lava tile (8x8) */
    //% fixedInstance blockIdentity=bitmaps._bitmap tags="tile"
    export const tileLava = bmp`
        4 2 4 4 4 4 2 4
        4 4 4 5 4 4 4 2
        2 4 4 4 4 4 4 4
        4 4 4 4 2 4 4 4
        4 4 2 4 4 4 5 4
        2 2 4 4 2 2 2 2
        2 2 2 2 2 2 2 2
        2 2 2 2 2 2 2 2
    `
}

enum ArtPiece {
    //% block="hero"
    Hero,
    //% block="alien"
    Alien,
    //% block="robot"
    Robot,
    //% block="rocket"
    Rocket,
    //% block="asteroid"
    Asteroid,
    //% block="coin"
    Coin,
    //% block="gem"
    Gem,
    //% block="heart"
    Heart,
    //% block="star"
    Star,
    //% block="laser"
    Laser,
    //% block="flag"
    Flag,
    //% block="atom"
    Atom,
    //% block="gear"
    Gear,
    //% block="light bulb"
    Bulb,
    //% block="beaker"
    Beaker,
    //% block="tile brick"
    TileBrick,
    //% block="tile grass"
    TileGrass,
    //% block="tile stone"
    TileStone,
    //% block="tile water"
    TileWater,
    //% block="tile lava"
    TileLava,
}

namespace steamArt {
    /**
     * Pick a ready-made picture from the STEAM Arcade gallery
     */
    //% blockNamespace=sprites group="Create" weight=90
    //% blockId=steam_art_pick block="gallery art %piece"
    export function pick(piece: ArtPiece): Bitmap {
        switch (piece) {
            case ArtPiece.Hero: return hero
            case ArtPiece.Alien: return alien
            case ArtPiece.Robot: return robot
            case ArtPiece.Rocket: return rocket
            case ArtPiece.Asteroid: return asteroid
            case ArtPiece.Coin: return coin
            case ArtPiece.Gem: return gem
            case ArtPiece.Heart: return heart
            case ArtPiece.Star: return star
            case ArtPiece.Laser: return laser
            case ArtPiece.Flag: return flag
            case ArtPiece.Atom: return atom
            case ArtPiece.Gear: return gear
            case ArtPiece.Bulb: return bulb
            case ArtPiece.Beaker: return beaker
            case ArtPiece.TileBrick: return tileBrick
            case ArtPiece.TileGrass: return tileGrass
            case ArtPiece.TileStone: return tileStone
            case ArtPiece.TileWater: return tileWater
            case ArtPiece.TileLava: return tileLava
        }
        return hero
    }
}

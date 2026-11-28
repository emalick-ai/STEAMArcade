/**
 * Tilemaps: build game worlds by drawing a small "map picture".
 * Every pixel of the map is one tile, and the pixel's color says which tile goes there.
 * Example: a 40x15 map with 8x8 tiles makes a level 320 pixels wide that scrolls.
 */
//% color="#26a65b" weight=96 icon="\uf00a" block="Tilemap"
//% groups='["Map", "Tiles", "Walls", "Locations", "Events"]'
namespace tiles {

    /**
     * Set the level map. Draw it in the image editor: each pixel = one tile.
     * Make it 20x15 for one screen (8x8 tiles) or wider/taller for a scrolling world.
     */
    //% group="Map" weight=100
    //% blockId=steam_tiles_setmap block="set tilemap to %map=bitmap_picker"
    export function setTilemap(map: Bitmap) {
        steamEngine.map = map ? map.clone() : null // clone so the level can be changed while playing
        steamEngine.ensureStarted()
    }

    /**
     * Choose the size of each tile
     */
    //% group="Map" weight=95
    //% blockId=steam_tiles_setsize block="set tile size to %size"
    export function setTileSize(size: TileScale) {
        steamEngine.tileSize = size
    }

    /**
     * Number of columns in the tilemap
     */
    //% group="Map" weight=80
    //% blockId=steam_tiles_columns block="tilemap columns"
    export function columns(): number {
        return steamEngine.map ? steamEngine.map.width : 0
    }

    /**
     * Number of rows in the tilemap
     */
    //% group="Map" weight=79
    //% blockId=steam_tiles_rows block="tilemap rows"
    export function rows(): number {
        return steamEngine.map ? steamEngine.map.height : 0
    }

    /**
     * Draw a picture for every tile of a map color (otherwise the tile is a solid block of that color)
     */
    //% group="Tiles" weight=100
    //% blockId=steam_tiles_setimage block="set tile color %color=colorindexpicker to image %img=bitmap_picker"
    //% color.defl=7
    export function setTileImage(color: number, img: Bitmap) {
        steamEngine.tileImages[color & 0xf] = img
    }

    /**
     * Make tiles of a color solid walls (or not)
     */
    //% group="Walls" weight=100
    //% blockId=steam_tiles_setwall block="set tile color %color=colorindexpicker as wall %on"
    //% on.shadow=toggleOnOff on.defl=true color.defl=7
    export function setWall(color: number, on: boolean) {
        steamEngine.wallColors[color & 0xf] = on
    }

    /**
     * Check if the tile at a column and row is a wall
     */
    //% group="Walls" weight=90
    //% blockId=steam_tiles_iswall block="is wall at column %col row %row"
    export function isWallAt(col: number, row: number): boolean {
        return steamEngine.isWall(col, row)
    }

    /**
     * Color of the tile at a column and row (0 = empty)
     */
    //% group="Locations" weight=100
    //% blockId=steam_tiles_getat block="tile color at column %col row %row"
    export function tileAt(col: number, row: number): number {
        const m = steamEngine.map
        if (!m || col < 0 || row < 0 || col >= m.width || row >= m.height) return 0
        return m.getPixel(col, row)
    }

    /**
     * Change one tile of the map (use color 0 to clear it)
     */
    //% group="Locations" weight=99
    //% blockId=steam_tiles_setat block="set tile at column %col row %row to color %color=colorindexpicker"
    export function setTileAt(col: number, row: number, color: number) {
        if (steamEngine.map) steamEngine.map.setPixel(col, row, color & 0xf)
    }

    /**
     * Replace every tile of one color with another color
     */
    //% group="Locations" weight=95
    //% blockId=steam_tiles_replace block="replace all tiles %from=colorindexpicker with %to=colorindexpicker"
    export function replaceAll(from: number, to: number) {
        if (steamEngine.map) steamEngine.map.replace(from & 0xf, to & 0xf)
    }

    /**
     * Count how many tiles have a color (handy for "collect all the coins")
     */
    //% group="Locations" weight=94
    //% blockId=steam_tiles_count block="number of tiles with color %color=colorindexpicker"
    export function countTiles(color: number): number {
        const m = steamEngine.map
        if (!m) return 0
        let n = 0
        for (let r = 0; r < m.height; r++)
            for (let c = 0; c < m.width; c++)
                if (m.getPixel(c, r) == color) n++
        return n
    }

    /**
     * Put a sprite in the middle of a tile
     */
    //% group="Locations" weight=90
    //% blockId=steam_tiles_place block="place %sprite=variables_get(mySprite) on tile column %col row %row"
    export function placeOnTile(sprite: Sprite, col: number, row: number) {
        if (!sprite) return
        const ts = steamEngine.tileSize
        sprite.setPosition(col * ts + ts / 2, row * ts + ts / 2)
    }

    /**
     * Put a sprite on a random tile of a color
     */
    //% group="Locations" weight=89
    //% blockId=steam_tiles_placerandom block="place %sprite=variables_get(mySprite) on random tile with color %color=colorindexpicker"
    export function placeOnRandomTile(sprite: Sprite, color: number) {
        const m = steamEngine.map
        if (!sprite || !m) return
        const cols: number[] = []
        const rws: number[] = []
        for (let r = 0; r < m.height; r++)
            for (let c = 0; c < m.width; c++)
                if (m.getPixel(c, r) == color) { cols.push(c); rws.push(r) }
        if (cols.length == 0) return
        const i = randint(0, cols.length - 1)
        placeOnTile(sprite, cols[i], rws[i])
    }

    /**
     * Column of the tile under a sprite's center
     */
    //% group="Locations" weight=80
    //% blockId=steam_tiles_colof block="column of %sprite=variables_get(mySprite)"
    export function columnOf(sprite: Sprite): number {
        return sprite ? Math.floor(sprite.x / steamEngine.tileSize) : 0
    }

    /**
     * Row of the tile under a sprite's center
     */
    //% group="Locations" weight=79
    //% blockId=steam_tiles_rowof block="row of %sprite=variables_get(mySprite)"
    export function rowOf(sprite: Sprite): number {
        return sprite ? Math.floor(sprite.y / steamEngine.tileSize) : 0
    }

    /**
     * Run code when a sprite's center is on a tile of a color (coins, lava, doors, goals...)
     */
    //% group="Events" weight=100
    //% blockId=steam_tiles_onoverlap block="on $sprite of kind $kind overlaps tile color $color at $column $row"
    //% color.shadow=colorindexpicker color.defl=5
    //% draggableParameters="reporter"
    export function onOverlapTile(kind: SpriteKind, color: number, handler: (sprite: Sprite, column: number, row: number) => void) {
        steamEngine.tileHandlers.push(new steamEngine.TileHandler(kind, color & 0xf, handler))
        steamEngine.ensureStarted()
    }

    /**
     * Run code when a sprite bumps into a wall tile or the edge of the world.
     * Runs every frame while touching.
     */
    //% group="Events" weight=90
    //% blockId=steam_tiles_onwall block="on $sprite of kind $kind hits wall"
    //% draggableParameters="reporter"
    export function onHitWall(kind: SpriteKind, handler: (sprite: Sprite) => void) {
        steamEngine.wallHandlers.push(new steamEngine.KindHandler(kind, handler))
        steamEngine.ensureStarted()
    }
}

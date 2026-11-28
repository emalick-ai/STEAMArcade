/**
 * Backgrounds, camera and screen effects
 */
//% color="#4b6584" weight=97 icon="\uf1fe" block="Scene"
//% groups='["Screen", "Camera", "Effects"]'
namespace scene {

    /**
     * Fill the background with a color
     */
    //% group="Screen" weight=100
    //% blockId=steam_scene_bgcolor block="set background color to %color=colorindexpicker"
    //% color.defl=9
    export function setBackgroundColor(color: number) {
        steamEngine.bgColor = color & 0xf
        steamEngine.ensureStarted()
    }

    /**
     * Draw a picture behind everything (best at 160x120)
     */
    //% group="Screen" weight=99
    //% blockId=steam_scene_bgimage block="set background image to %img=bitmap_picker"
    export function setBackgroundImage(img: Bitmap) {
        steamEngine.bgImage = img
        steamEngine.ensureStarted()
    }

    /**
     * Width of the display in pixels (160)
     */
    //% group="Screen" weight=80
    //% blockId=steam_scene_width block="screen width"
    export function screenWidth(): number {
        return steamEngine.SCREEN_W
    }

    /**
     * Height of the display in pixels (120)
     */
    //% group="Screen" weight=79
    //% blockId=steam_scene_height block="screen height"
    export function screenHeight(): number {
        return steamEngine.SCREEN_H
    }

    /**
     * Make the camera follow a sprite through a large tilemap world
     */
    //% group="Camera" weight=100
    //% blockId=steam_scene_camfollow block="camera follow sprite %sprite=variables_get(mySprite)"
    export function cameraFollowSprite(sprite: Sprite) {
        steamEngine.followTarget = sprite
    }

    /**
     * Point the camera so (x, y) is at the center of the screen
     */
    //% group="Camera" weight=90
    //% blockId=steam_scene_center block="center camera at x %x y %y"
    export function centerCameraAt(x: number, y: number) {
        steamEngine.followTarget = null
        steamEngine.camX = x - steamEngine.SCREEN_W / 2
        steamEngine.camY = y - steamEngine.SCREEN_H / 2
    }

    /**
     * World x position of the left edge of the screen
     */
    //% group="Camera" weight=80
    //% blockId=steam_scene_camleft block="camera left"
    export function cameraLeft(): number {
        return steamEngine.camX
    }

    /**
     * World y position of the top edge of the screen
     */
    //% group="Camera" weight=79
    //% blockId=steam_scene_camtop block="camera top"
    export function cameraTop(): number {
        return steamEngine.camY
    }

    /**
     * Shake the screen (explosions, hits, earthquakes!)
     */
    //% group="Effects" weight=100
    //% blockId=steam_scene_shake block="camera shake by %amount pixels for %ms ms"
    //% amount.defl=4 ms.defl=500
    export function cameraShake(amount: number = 4, ms: number = 500) {
        steamEngine.shake(amount, ms)
    }

    /**
     * Make a burst of colored particles at a position (in world pixels)
     */
    //% group="Effects" weight=90
    //% blockId=steam_scene_burst block="particle burst at x %x y %y color %color=colorindexpicker"
    //% color.defl=5 x.defl=80 y.defl=60
    export function particleBurst(x: number, y: number, color: number) {
        steamEngine.spawnParticles(x, y, color, 16, 70)
    }

    /**
     * Set how many times per second the game updates (10–60)
     */
    //% group="Effects" weight=10 advanced=true
    //% blockId=steam_scene_fps block="set frame rate to %fps"
    //% fps.min=10 fps.max=60 fps.defl=30
    export function setFrameRate(fps: number) {
        fps = Math.constrain(fps, 10, 60)
        steamEngine.frameMs = Math.idiv(1000, fps)
    }
}

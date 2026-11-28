/**
 * STEAM Arcade additions to the display shield's Controller category
 */
namespace controller {

    /**
     * Move a sprite with the D-pad. Set vy to 0 for platformers (left/right only) so gravity still works.
     */
    //% weight=95 group="STEAM Arcade"
    //% blockId=steam_controller_move block="move %sprite=variables_get(mySprite) with buttons || vx %vx vy %vy"
    //% vx.defl=100 vy.defl=100
    //% expandableArgumentMode="toggle"
    export function moveSprite(sprite: Sprite, vx: number = 100, vy: number = 100) {
        if (!sprite) return
        const i = steamEngine.controlled.indexOf(sprite)
        if (vx == 0 && vy == 0) {
            if (i >= 0) {
                steamEngine.controlled.removeAt(i)
                steamEngine.controlVX.removeAt(i)
                steamEngine.controlVY.removeAt(i)
            }
            return
        }
        if (i >= 0) {
            steamEngine.controlVX[i] = vx
            steamEngine.controlVY[i] = vy
        } else {
            steamEngine.controlled.push(sprite)
            steamEngine.controlVX.push(vx)
            steamEngine.controlVY.push(vy)
        }
        steamEngine.ensureStarted()
    }

    /**
     * -1 when left is pressed, 1 when right is pressed, 0 otherwise
     */
    //% weight=80 group="STEAM Arcade"
    //% blockId=steam_controller_dx block="d-pad x direction"
    export function dx(): number {
        return (controller.right.isPressed() ? 1 : 0) - (controller.left.isPressed() ? 1 : 0)
    }

    /**
     * -1 when up is pressed, 1 when down is pressed, 0 otherwise
     */
    //% weight=79 group="STEAM Arcade"
    //% blockId=steam_controller_dy block="d-pad y direction"
    export function dy(): number {
        return (controller.down.isPressed() ? 1 : 0) - (controller.up.isPressed() ? 1 : 0)
    }
}

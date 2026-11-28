/**
 * Create and control game sprites
 */
//% color="#4B7BEC" weight=99 icon="\uf1d8" block="Sprites"
//% groups='["Create", "Physics", "Effects", "Image", "Behaviors", "Overlaps", "Lifecycle"]'
namespace sprites {

    /**
     * Create a new sprite from an image
     */
    //% group="Create" weight=100
    //% blockId=steam_sprites_create block="sprite %img=bitmap_picker of kind %kind"
    //% blockSetVariable=mySprite
    export function create(img: Bitmap, kind: SpriteKind = SpriteKind.Player): Sprite {
        const s = new Sprite(img, kind)
        steamEngine.addSprite(s)
        return s
    }

    /**
     * Shoot a projectile from a sprite. It is destroyed when it leaves the screen.
     */
    //% group="Create" weight=95
    //% blockId=steam_sprites_projectile_sprite block="projectile %img=bitmap_picker from %sprite=variables_get(mySprite) with vx %vx vy %vy"
    //% blockSetVariable=projectile
    //% vx.defl=80 vy.defl=0
    export function createProjectileFromSprite(img: Bitmap, sprite: Sprite, vx: number, vy: number): Sprite {
        const p = new Sprite(img, SpriteKind.Projectile)
        if (sprite) p.setPosition(sprite.x, sprite.y)
        p.setVelocity(vx, vy)
        p.setFlag(SpriteFlagOpt.AutoDestroy, true)
        steamEngine.addSprite(p)
        return p
    }

    /**
     * Launch a projectile from the edge of the screen (based on its direction)
     */
    //% group="Create" weight=94
    //% blockId=steam_sprites_projectile_side block="projectile %img=bitmap_picker from side with vx %vx vy %vy"
    //% blockSetVariable=projectile
    //% vx.defl=50 vy.defl=50
    export function createProjectileFromSide(img: Bitmap, vx: number, vy: number): Sprite {
        const p = new Sprite(img, SpriteKind.Projectile)
        const w = img.width, h = img.height
        let x = steamEngine.camX + randint(0, steamEngine.SCREEN_W)
        let y = steamEngine.camY + randint(0, steamEngine.SCREEN_H)
        if (vx > 0) x = steamEngine.camX - w / 2
        else if (vx < 0) x = steamEngine.camX + steamEngine.SCREEN_W + w / 2
        if (vy > 0) y = steamEngine.camY - h / 2
        else if (vy < 0) y = steamEngine.camY + steamEngine.SCREEN_H + h / 2
        p.setPosition(x, y)
        p.setVelocity(vx, vy)
        p.setFlag(SpriteFlagOpt.AutoDestroy, true)
        steamEngine.addSprite(p)
        return p
    }

    /**
     * Run code when a sprite of one kind touches a sprite of another kind
     */
    //% group="Overlaps" weight=100
    //% blockId=steam_sprites_onoverlap block="on $sprite of kind $kind overlaps $otherSprite of kind $otherKind"
    //% draggableParameters="reporter"
    //% kind.defl=SpriteKind.Player otherKind.defl=SpriteKind.Enemy
    export function onOverlap(kind: SpriteKind, otherKind: SpriteKind, handler: (sprite: Sprite, otherSprite: Sprite) => void) {
        steamEngine.overlapHandlers.push(new steamEngine.PairHandler(kind, otherKind, handler))
        steamEngine.ensureStarted()
    }

    /**
     * Run code when a sprite of a kind is created
     */
    //% group="Lifecycle" weight=90
    //% blockId=steam_sprites_oncreated block="on created $sprite of kind $kind"
    //% draggableParameters="reporter"
    export function onCreated(kind: SpriteKind, handler: (sprite: Sprite) => void) {
        steamEngine.createHandlers.push(new steamEngine.KindHandler(kind, handler))
    }

    /**
     * Run code when a sprite of a kind is destroyed
     */
    //% group="Lifecycle" weight=89
    //% blockId=steam_sprites_ondestroyed block="on destroyed $sprite of kind $kind"
    //% draggableParameters="reporter"
    export function onDestroyed(kind: SpriteKind, handler: (sprite: Sprite) => void) {
        steamEngine.destroyHandlers.push(new steamEngine.KindHandler(kind, handler))
        steamEngine.ensureStarted()
    }

    /**
     * Get a list of every sprite of a kind
     */
    //% group="Lifecycle" weight=80
    //% blockId=steam_sprites_allofkind block="array of sprites of kind %kind"
    export function allOfKind(kind: SpriteKind): Sprite[] {
        const res: Sprite[] = []
        for (const s of steamEngine.sprites) {
            if (!s.destroyed && s.kind() == kind) res.push(s)
        }
        return res
    }

    /**
     * Count the sprites of a kind
     */
    //% group="Lifecycle" weight=79
    //% blockId=steam_sprites_countofkind block="number of sprites of kind %kind"
    export function countOfKind(kind: SpriteKind): number {
        return allOfKind(kind).length
    }

    /**
     * Destroy every sprite of a kind
     */
    //% group="Lifecycle" weight=78
    //% blockId=steam_sprites_destroyall block="destroy all sprites of kind %kind || with %effect effect"
    //% expandableArgumentMode="toggle"
    export function destroyAllOfKind(kind: SpriteKind, effect: DestroyEffect = DestroyEffect.None) {
        for (const s of allOfKind(kind)) s.destroy(effect)
    }
}

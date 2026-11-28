/**
 * STEAM Arcade — core game engine.
 * Runs a fixed-rate game loop that updates physics, collisions and events,
 * then draws the scene, tilemap, sprites and HUD to the display shield.
 */
namespace steamEngine {
    export const SCREEN_W = 160
    export const SCREEN_H = 120

    // ---------- world state ----------
    export let sprites: Sprite[] = []
    export let nextId = 1
    export let zDirty = false
    let started = false
    export let running = true
    export let paused = false
    export let frameMs = 33 // ~30 frames per second

    // ---------- scene ----------
    export let bgColor = 15
    export let bgImage: Bitmap = null
    export let camX = 0
    export let camY = 0
    export let followTarget: Sprite = null
    let shakeAmount = 0
    let shakeUntil = 0

    // ---------- tilemap ----------
    export let map: Bitmap = null
    export let tileSize = 8
    export let tileImages: Bitmap[] = []
    export let wallColors: boolean[] = []
    for (let i = 0; i < 16; i++) {
        tileImages.push(null)
        wallColors.push(false)
    }

    // ---------- controller ----------
    export let controlled: Sprite[] = []
    export let controlVX: number[] = []
    export let controlVY: number[] = []
    export let tiltSprite: Sprite = null
    export let tiltSpeed = 0
    export let tiltAxes = TiltAxes.Both

    // ---------- particles ----------
    let px: number[] = []
    let py: number[] = []
    let pvx: number[] = []
    let pvy: number[] = []
    let plife: number[] = []
    let pcolor: number[] = []
    const MAX_PARTICLES = 60

    // ---------- event handlers ----------
    export class PairHandler {
        constructor(public kind: number, public other: number, public handler: (sprite: Sprite, otherSprite: Sprite) => void) { }
    }
    export class KindHandler {
        constructor(public kind: number, public handler: (sprite: Sprite) => void) { }
    }
    export class TileHandler {
        constructor(public kind: number, public color: number, public handler: (sprite: Sprite, column: number, row: number) => void) { }
    }
    export class IntervalHandler {
        constructor(public interval: number, public next: number, public handler: () => void) { }
    }

    export let overlapHandlers: PairHandler[] = []
    export let destroyHandlers: KindHandler[] = []
    export let createHandlers: KindHandler[] = []
    export let wallHandlers: KindHandler[] = []
    export let tileHandlers: TileHandler[] = []
    export let updateHandlers: (() => void)[] = []
    export let intervalHandlers: IntervalHandler[] = []
    export let hudDrawers: ((scr: Bitmap) => void)[] = []

    // ---------- helpers ----------
    export function worldWidth(): number {
        return map ? map.width * tileSize : SCREEN_W
    }
    export function worldHeight(): number {
        return map ? map.height * tileSize : SCREEN_H
    }

    export function isWall(col: number, row: number): boolean {
        if (!map) return false
        if (col < 0 || row < 0 || col >= map.width || row >= map.height) return false
        return wallColors[map.getPixel(col, row)]
    }

    export function addSprite(s: Sprite) {
        sprites.push(s)
        zDirty = true
        ensureStarted()
        for (const h of createHandlers) {
            if (h.kind == s.kind()) h.handler(s)
        }
    }

    export function overlaps(a: Sprite, b: Sprite): boolean {
        const aw = a.image().width, ah = a.image().height
        const bw = b.image().width, bh = b.image().height
        const al = a.x - aw / 2, at = a.y - ah / 2
        const bl = b.x - bw / 2, bt = b.y - bh / 2
        return al < bl + bw && bl < al + aw && at < bt + bh && bt < at + ah
    }

    export function shake(amount: number, ms: number) {
        shakeAmount = amount
        shakeUntil = control.millis() + ms
    }

    export function spawnParticles(x: number, y: number, color: number, count: number, speed: number) {
        for (let i = 0; i < count; i++) {
            if (px.length >= MAX_PARTICLES) return
            px.push(x)
            py.push(y)
            pvx.push(randint(-speed, speed))
            pvy.push(randint(-speed, speed))
            plife.push(randint(250, 600))
            pcolor.push(color)
        }
    }

    // ---------- main loop ----------
    export function ensureStarted() {
        if (started) return
        started = true
        control.runInParallel(() => {
            let last = control.millis()
            while (running) {
                const now = control.millis()
                let dt = now - last
                last = now
                if (dt > 100) dt = 100 // avoid huge jumps after a pause
                if (!paused) {
                    step(dt, now)
                    render(now)
                    control.__screen.update()
                }
                const used = control.millis() - now
                basic.pause(Math.max(1, frameMs - used))
            }
        })
    }

    function step(dtMs: number, now: number) {
        const dt = dtMs / 1000

        // 1. controller input -> velocity
        for (let i = 0; i < controlled.length; i++) {
            const s = controlled[i]
            if (s.destroyed) continue
            if (controlVX[i] != 0) {
                let dx = 0
                if (controller.left.isPressed()) dx -= 1
                if (controller.right.isPressed()) dx += 1
                s.vx = dx * controlVX[i]
            }
            if (controlVY[i] != 0) {
                let dy = 0
                if (controller.up.isPressed()) dy -= 1
                if (controller.down.isPressed()) dy += 1
                s.vy = dy * controlVY[i]
            }
        }

        // 2. micro:bit tilt -> velocity (STEAM control)
        if (tiltSprite && !tiltSprite.destroyed) {
            if (tiltAxes != TiltAxes.Vertical)
                tiltSprite.vx = Math.constrain(input.acceleration(Dimension.X) * tiltSpeed / 512, -tiltSpeed, tiltSpeed)
            if (tiltAxes != TiltAxes.Horizontal)
                tiltSprite.vy = Math.constrain(input.acceleration(Dimension.Y) * tiltSpeed / 512, -tiltSpeed, tiltSpeed)
        }

        // 3. physics
        const ww = worldWidth(), wh = worldHeight()
        for (const s of sprites) {
            if (s.destroyed) continue
            if (s.lifespan > 0) {
                s.lifespan -= dtMs
                if (s.lifespan <= 0) {
                    s.destroy()
                    continue
                }
            }
            if (s.followTarget) {
                if (s.followTarget.destroyed) s.followTarget = null
                else {
                    const fx = s.followTarget.x - s.x, fy = s.followTarget.y - s.y
                    const d = Math.sqrt(fx * fx + fy * fy)
                    if (d > 2) {
                        s.vx = fx / d * s.followSpeed
                        s.vy = fy / d * s.followSpeed
                    } else {
                        s.vx = 0
                        s.vy = 0
                    }
                }
            }
            s.vx += s.ax * dt
            s.vy += s.ay * dt
            if (s.ax == 0 && s.fx != 0) s.vx = applyFriction(s.vx, s.fx * dt)
            if (s.ay == 0 && s.fy != 0) s.vy = applyFriction(s.vy, s.fy * dt)
            s.vx = Math.constrain(s.vx, -500, 500)
            s.vy = Math.constrain(s.vy, -500, 500)

            s._hit = 0
            moveX(s, s.vx * dt)
            moveY(s, s.vy * dt)

            const w = s.image().width, h = s.image().height
            const bounce = (s.flags & SpriteFlagOpt.BounceOnWall) != 0
            if (bounce || (s.flags & SpriteFlagOpt.StayInScreen)) {
                if (s.x - w / 2 < 0) { s.x = w / 2; s._hit |= CollisionSide.Left; s.vx = bounce ? Math.abs(s.vx) : 0 }
                if (s.x + w / 2 > ww) { s.x = ww - w / 2; s._hit |= CollisionSide.Right; s.vx = bounce ? -Math.abs(s.vx) : 0 }
                if (s.y - h / 2 < 0) { s.y = h / 2; s._hit |= CollisionSide.Top; s.vy = bounce ? Math.abs(s.vy) : 0 }
                if (s.y + h / 2 > wh) { s.y = wh - h / 2; s._hit |= CollisionSide.Bottom; s.vy = bounce ? -Math.abs(s.vy) : 0 }
            }
            if (s.flags & SpriteFlagOpt.AutoDestroy) {
                const sx = s.x - camX, sy = s.y - camY
                if (sx + w / 2 < -8 || sx - w / 2 > SCREEN_W + 8 || sy + h / 2 < -8 || sy - h / 2 > SCREEN_H + 8)
                    s.destroy()
            }
            s._lastHit = s._hit
        }

        // 4. particles
        for (let i = px.length - 1; i >= 0; i--) {
            plife[i] -= dtMs
            if (plife[i] <= 0) {
                px.removeAt(i); py.removeAt(i); pvx.removeAt(i); pvy.removeAt(i); plife.removeAt(i); pcolor.removeAt(i)
            } else {
                px[i] += pvx[i] * dt
                py[i] += pvy[i] * dt
            }
        }

        // 5. sprite-sprite overlaps
        for (const h of overlapHandlers) {
            for (const a of sprites) {
                if (a.destroyed || a.kind() != h.kind || (a.flags & SpriteFlagOpt.Ghost)) continue
                for (const b of sprites) {
                    if (b === a || b.destroyed || a.destroyed || b.kind() != h.other || (b.flags & SpriteFlagOpt.Ghost)) continue
                    if (overlaps(a, b)) h.handler(a, b)
                }
            }
        }

        // 6. tilemap events
        if (map) {
            for (const th of tileHandlers) {
                for (const s of sprites) {
                    if (s.destroyed || s.kind() != th.kind) continue
                    const c = Math.floor(s.x / tileSize), r = Math.floor(s.y / tileSize)
                    if (c < 0 || r < 0 || c >= map.width || r >= map.height) continue
                    if (map.getPixel(c, r) == th.color) th.handler(s, c, r)
                }
            }
        }
        for (const wh2 of wallHandlers) {
            for (const s of sprites) {
                if (!s.destroyed && s._hit != 0 && s.kind() == wh2.kind) wh2.handler(s)
            }
        }

        // 7. camera
        if (followTarget) {
            if (followTarget.destroyed) followTarget = null
            else {
                camX = followTarget.x - SCREEN_W / 2
                camY = followTarget.y - SCREEN_H / 2
            }
        }
        camX = Math.constrain(camX, 0, Math.max(0, worldWidth() - SCREEN_W))
        camY = Math.constrain(camY, 0, Math.max(0, worldHeight() - SCREEN_H))

        // 8. timers and user code
        info._tick(now)
        for (const ih of intervalHandlers) {
            if (now >= ih.next) {
                ih.next = now + ih.interval
                ih.handler()
            }
        }
        for (const u of updateHandlers) u()

        // 9. remove destroyed sprites
        let removed = false
        for (let i = sprites.length - 1; i >= 0; i--) {
            const s = sprites[i]
            if (s.destroyed) {
                sprites.removeAt(i)
                removed = true
                for (const dh of destroyHandlers) {
                    if (dh.kind == s.kind()) dh.handler(s)
                }
            }
        }
        if (removed) {
            for (let i = controlled.length - 1; i >= 0; i--) {
                if (controlled[i].destroyed) {
                    controlled.removeAt(i); controlVX.removeAt(i); controlVY.removeAt(i)
                }
            }
        }
    }

    function applyFriction(v: number, f: number): number {
        if (v > 0) return Math.max(0, v - f)
        if (v < 0) return Math.min(0, v + f)
        return 0
    }

    function moveX(s: Sprite, dx: number) {
        if (dx == 0) return
        if (!map || (s.flags & SpriteFlagOpt.Ghost)) { s.x += dx; return }
        const maxStep = tileSize / 2
        let remaining = dx
        while (remaining != 0) {
            const stepDx = Math.constrain(remaining, -maxStep, maxStep)
            remaining -= stepDx
            s.x += stepDx
            if (resolveX(s, stepDx)) return
        }
    }

    function moveY(s: Sprite, dy: number) {
        if (dy == 0) return
        if (!map || (s.flags & SpriteFlagOpt.Ghost)) { s.y += dy; return }
        const maxStep = tileSize / 2
        let remaining = dy
        while (remaining != 0) {
            const stepDy = Math.constrain(remaining, -maxStep, maxStep)
            remaining -= stepDy
            s.y += stepDy
            if (resolveY(s, stepDy)) return
        }
    }

    function resolveX(s: Sprite, dx: number): boolean {
        const w = s.image().width, h = s.image().height
        const left = s.x - w / 2, top = s.y - h / 2
        const r0 = Math.floor(top / tileSize)
        const r1 = Math.floor((top + h - 0.01) / tileSize)
        const bounce = (s.flags & SpriteFlagOpt.BounceOnWall) != 0
        if (dx > 0) {
            const c = Math.floor((left + w - 0.01) / tileSize)
            for (let r = r0; r <= r1; r++) {
                if (isWall(c, r)) {
                    s.x = c * tileSize - w / 2
                    s._hit |= CollisionSide.Right
                    s.vx = bounce ? -Math.abs(s.vx) : 0
                    return true
                }
            }
        } else {
            const c = Math.floor(left / tileSize)
            for (let r = r0; r <= r1; r++) {
                if (isWall(c, r)) {
                    s.x = (c + 1) * tileSize + w / 2
                    s._hit |= CollisionSide.Left
                    s.vx = bounce ? Math.abs(s.vx) : 0
                    return true
                }
            }
        }
        return false
    }

    function resolveY(s: Sprite, dy: number): boolean {
        const w = s.image().width, h = s.image().height
        const left = s.x - w / 2, top = s.y - h / 2
        const c0 = Math.floor(left / tileSize)
        const c1 = Math.floor((left + w - 0.01) / tileSize)
        const bounce = (s.flags & SpriteFlagOpt.BounceOnWall) != 0
        if (dy > 0) {
            const r = Math.floor((top + h - 0.01) / tileSize)
            for (let c = c0; c <= c1; c++) {
                if (isWall(c, r)) {
                    s.y = r * tileSize - h / 2
                    s._hit |= CollisionSide.Bottom
                    s.vy = bounce ? -Math.abs(s.vy) : 0
                    return true
                }
            }
        } else {
            const r = Math.floor(top / tileSize)
            for (let c = c0; c <= c1; c++) {
                if (isWall(c, r)) {
                    s.y = (r + 1) * tileSize + h / 2
                    s._hit |= CollisionSide.Top
                    s.vy = bounce ? Math.abs(s.vy) : 0
                    return true
                }
            }
        }
        return false
    }

    // ---------- rendering ----------
    function render(now: number) {
        const scr = screen()
        let ox = 0, oy = 0
        if (now < shakeUntil) {
            ox = randint(-shakeAmount, shakeAmount)
            oy = randint(-shakeAmount, shakeAmount)
        }
        scr.fill(bgColor)
        if (bgImage) scr.drawTransparentBitmap(bgImage, ox, oy)

        const cx = Math.floor(camX) - ox
        const cy = Math.floor(camY) - oy
        if (map) drawTilemap(scr, cx, cy)

        if (zDirty) {
            sprites.sort((a, b) => a.z - b.z)
            zDirty = false
        }
        for (const s of sprites) {
            if (s.destroyed || (s.flags & SpriteFlagOpt.Invisible)) continue
            const img = s.image()
            const rel = (s.flags & SpriteFlagOpt.RelativeToCamera) != 0
            const sx = Math.floor(s.x - img.width / 2) - (rel ? 0 : cx)
            const sy = Math.floor(s.y - img.height / 2) - (rel ? 0 : cy)
            if (sx >= SCREEN_W || sy >= SCREEN_H || sx + img.width < 0 || sy + img.height < 0) continue
            scr.drawTransparentBitmap(img, sx, sy)
        }

        for (let i = 0; i < px.length; i++) {
            scr.setPixel(Math.floor(px[i]) - cx, Math.floor(py[i]) - cy, pcolor[i])
        }

        // speech bubbles
        for (const s of sprites) {
            if (s.destroyed || !s.sayText) continue
            if (s.sayUntil > 0 && now > s.sayUntil) { s.sayText = null; continue }
            const rel = (s.flags & SpriteFlagOpt.RelativeToCamera) != 0
            const tw = s.sayText.length * 6 + 4
            let bx = Math.floor(s.x - tw / 2) - (rel ? 0 : cx)
            let by = Math.floor(s.y - s.image().height / 2) - 13 - (rel ? 0 : cy)
            bx = Math.constrain(bx, 0, SCREEN_W - tw)
            by = Math.max(0, by)
            scr.fillRect(bx, by, tw, 11, 1)
            scr.drawRect(bx, by, tw, 11, 15)
            scr.print(s.sayText, bx + 2, by + 2, 15)
        }

        for (const d of hudDrawers) d(scr)
    }

    function drawTilemap(scr: Bitmap, cx: number, cy: number) {
        const ts = tileSize
        const c0 = Math.max(0, Math.floor(cx / ts))
        const r0 = Math.max(0, Math.floor(cy / ts))
        const c1 = Math.min(map.width - 1, Math.floor((cx + SCREEN_W - 1) / ts))
        const r1 = Math.min(map.height - 1, Math.floor((cy + SCREEN_H - 1) / ts))
        for (let r = r0; r <= r1; r++) {
            for (let c = c0; c <= c1; c++) {
                const color = map.getPixel(c, r)
                if (color == 0) continue
                const sx = c * ts - cx, sy = r * ts - cy
                const img = tileImages[color]
                if (img) scr.drawTransparentBitmap(img, sx, sy)
                else scr.fillRect(sx, sy, ts, ts, color)
            }
        }
    }

    // ---------- full-screen messages (splash, game over) ----------
    export function drawPanel(title: string, subtitle: string, titleColor: number) {
        const scr = screen()
        scr.fillRect(10, 34, 140, 52, 15)
        scr.drawRect(10, 34, 140, 52, titleColor)
        scr.drawRect(12, 36, 136, 48, 1)
        scr.printCenter(title, 44, titleColor)
        if (subtitle) scr.printCenter(subtitle, 58, 1)
        scr.printCenter("press A", 72, 11)
        control.__screen.update()
    }
}

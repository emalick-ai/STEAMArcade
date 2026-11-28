/**
 * Game loop, timing and game over
 */
//% color="#8854d0" weight=98 icon="\uf11b" block="Game"
//% groups='["Gameplay", "Timing", "Messages"]'
namespace arcade {
    let _start = control.millis()

    /**
     * Run code every frame (about 30 times per second)
     */
    //% group="Timing" weight=100
    //% blockId=steam_game_onupdate block="on game update"
    export function onUpdate(handler: () => void) {
        steamEngine.updateHandlers.push(handler)
        steamEngine.ensureStarted()
    }

    /**
     * Run code every so many milliseconds (spawn enemies, change levels...)
     */
    //% group="Timing" weight=99
    //% blockId=steam_game_oninterval block="on game update every %ms ms"
    //% ms.defl=1000
    export function onUpdateInterval(ms: number, handler: () => void) {
        ms = Math.max(10, ms)
        steamEngine.intervalHandlers.push(new steamEngine.IntervalHandler(ms, control.millis() + ms, handler))
        steamEngine.ensureStarted()
    }

    /**
     * Milliseconds since the game started
     */
    //% group="Timing" weight=90
    //% blockId=steam_game_runtime block="game time (ms)"
    export function runtime(): number {
        return control.millis() - _start
    }

    /**
     * Show a title message and wait for the A button
     */
    //% group="Messages" weight=100
    //% blockId=steam_game_splash block="splash %title || %subtitle"
    //% title.defl="STEAM Arcade" subtitle.defl="Ready?"
    //% expandableArgumentMode="toggle"
    export function splash(title: string, subtitle: string = null) {
        const wasPaused = steamEngine.paused
        steamEngine.paused = true
        basic.pause(steamEngine.frameMs * 2) // let the current frame finish
        steamEngine.drawPanel(title, subtitle, 5)
        controller.A.pauseUntil(ControllerButtonEvent.Pressed)
        steamEngine.paused = wasPaused
        steamEngine.ensureStarted()
    }

    /**
     * End the game with a win or lose screen. Press A to play again.
     */
    //% group="Gameplay" weight=100
    //% blockId=steam_game_over block="game over %result"
    export function gameOver(result: GameResult = GameResult.Lose) {
        if (steamEngine.paused && !steamEngine.running) return
        steamEngine.paused = true
        steamEngine.running = false
        const win = result == GameResult.Win
        arcadeSound.play(win ? RetroSound.Win : RetroSound.Lose)
        control.runInParallel(() => {
            basic.pause(steamEngine.frameMs * 2)
            steamEngine.drawPanel(win ? "YOU WIN!" : "GAME OVER",
                "score " + info.score(), win ? 7 : 2)
            controller.A.pauseUntil(ControllerButtonEvent.Pressed)
            control.reset()
        })
    }
}

/**
 * Score, lives and countdown timer (shown on screen automatically)
 */
//% color="#cf6a87" weight=95 icon="\uf2bb" block="Info"
//% groups='["Score", "Life", "Countdown"]'
namespace info {
    let _score = 0
    let _showScore = false
    let _bestScore = 0
    let _life = 3
    let _showLife = false
    let _countdownEnd = 0
    let _countdownOn = false
    let _onLifeZero: () => void = null
    let _onCountdownEnd: () => void = null
    let _hudAdded = false

    const heart = bmp`
        . 2 2 . 2 2 .
        2 2 2 2 2 2 2
        2 2 2 2 2 2 2
        . 2 2 2 2 2 .
        . . 2 2 2 . .
        . . . 2 . . .
    `

    function addHud() {
        if (_hudAdded) return
        _hudAdded = true
        steamEngine.hudDrawers.push(drawHud)
        steamEngine.ensureStarted()
    }

    function drawHud(scr: Bitmap) {
        if (_showScore) {
            const t = "" + _score
            const w = t.length * 6 + 4
            scr.fillRect(steamEngine.SCREEN_W - w - 1, 1, w, 11, 15)
            scr.print(t, steamEngine.SCREEN_W - w + 1, 3, 1)
        }
        if (_showLife) {
            const n = Math.min(_life, 8)
            for (let i = 0; i < n; i++) scr.drawTransparentBitmap(heart, 2 + i * 9, 3)
            if (_life > 8) scr.print("+", 2 + 8 * 9, 2, 2)
        }
        if (_countdownOn) {
            const left = Math.max(0, _countdownEnd - control.millis())
            const t = "" + Math.ceil(left / 1000)
            const w = t.length * 6 + 4
            const x = Math.idiv(steamEngine.SCREEN_W - w, 2)
            scr.fillRect(x, 1, w, 11, 15)
            scr.print(t, x + 2, 3, left < 5000 ? 2 : 1)
        }
    }

    /** called by the engine every frame */
    export function _tick(now: number) {
        if (_countdownOn && now >= _countdownEnd) {
            _countdownOn = false
            if (_onCountdownEnd) _onCountdownEnd()
            else arcade.gameOver(GameResult.Lose)
        }
    }

    // ---------------- Score

    //% group="Score" weight=100
    //% blockId=steam_info_setscore block="set score to %value"
    export function setScore(value: number) {
        _score = value
        if (_score > _bestScore) _bestScore = _score
        _showScore = true
        addHud()
    }

    //% group="Score" weight=99
    //% blockId=steam_info_changescore block="change score by %value"
    //% value.defl=1
    export function changeScoreBy(value: number) {
        setScore(_score + value)
    }

    //% group="Score" weight=98
    //% blockId=steam_info_score block="score"
    export function score(): number {
        return _score
    }

    /**
     * Highest score reached during this game
     */
    //% group="Score" weight=90
    //% blockId=steam_info_best block="best score"
    export function bestScore(): number {
        return _bestScore
    }

    /**
     * Show or hide the score in the corner
     */
    //% group="Score" weight=80
    //% blockId=steam_info_showscore block="show score %on"
    //% on.shadow=toggleOnOff on.defl=true
    export function showScore(on: boolean) {
        _showScore = on
        addHud()
    }

    // ---------------- Life

    //% group="Life" weight=100
    //% blockId=steam_info_setlife block="set life to %value"
    //% value.defl=3
    export function setLife(value: number) {
        _life = value
        _showLife = true
        addHud()
        if (_life <= 0) {
            _life = 0
            if (_onLifeZero) _onLifeZero()
            else arcade.gameOver(GameResult.Lose)
        }
    }

    //% group="Life" weight=99
    //% blockId=steam_info_changelife block="change life by %value"
    //% value.defl=-1
    export function changeLifeBy(value: number) {
        setLife(_life + value)
    }

    //% group="Life" weight=98
    //% blockId=steam_info_life block="life"
    export function life(): number {
        return _life
    }

    /**
     * Run code when life reaches zero (otherwise the game ends)
     */
    //% group="Life" weight=90
    //% blockId=steam_info_onlifezero block="on life zero"
    export function onLifeZero(handler: () => void) {
        _onLifeZero = handler
    }

    // ---------------- Countdown

    /**
     * Start a countdown timer in seconds
     */
    //% group="Countdown" weight=100
    //% blockId=steam_info_startcountdown block="start countdown %seconds (s)"
    //% seconds.defl=10
    export function startCountdown(seconds: number) {
        _countdownEnd = control.millis() + seconds * 1000
        _countdownOn = true
        addHud()
    }

    //% group="Countdown" weight=99
    //% blockId=steam_info_stopcountdown block="stop countdown"
    export function stopCountdown() {
        _countdownOn = false
    }

    /**
     * Seconds left on the countdown
     */
    //% group="Countdown" weight=98
    //% blockId=steam_info_countdown block="countdown seconds left"
    export function countdown(): number {
        if (!_countdownOn) return 0
        return Math.max(0, Math.ceil((_countdownEnd - control.millis()) / 1000))
    }

    /**
     * Run code when the countdown reaches zero (otherwise the game ends)
     */
    //% group="Countdown" weight=90
    //% blockId=steam_info_oncountdownend block="on countdown end"
    export function onCountdownEnd(handler: () => void) {
        _onCountdownEnd = handler
    }
}

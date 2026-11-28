/**
 * STEAM blocks: connect micro:bit sensors to your game and show live data on the color screen
 */
//% color="#20bf6b" weight=93 icon="\uf0c3" block="STEAM"
//% groups='["Sensors", "Sensor Control", "Meters", "Graph"]'
namespace steam {

    // ---------------- Sensors

    /**
     * Read any micro:bit sensor
     */
    //% group="Sensors" weight=100
    //% blockId=steam_read block="%sensor"
    export function read(sensor: SteamSensor): number {
        switch (sensor) {
            case SteamSensor.TiltX: return input.acceleration(Dimension.X)
            case SteamSensor.TiltY: return input.acceleration(Dimension.Y)
            case SteamSensor.Light: return input.lightLevel()
            case SteamSensor.Temperature: return input.temperature()
            case SteamSensor.Sound: return input.soundLevel()
            case SteamSensor.Compass: return input.compassHeading()
            case SteamSensor.Strength: return input.acceleration(Dimension.Strength)
        }
        return 0
    }

    /**
     * Re-scale a sensor value to a new range (for example light 0-255 to screen x 0-160)
     */
    //% group="Sensors" weight=90
    //% blockId=steam_scale block="scale %value from %fromLow - %fromHigh to %toLow - %toHigh"
    //% fromLow.defl=0 fromHigh.defl=255 toLow.defl=0 toHigh.defl=160
    //% inlineInputMode=inline
    export function scale(value: number, fromLow: number, fromHigh: number, toLow: number, toHigh: number): number {
        if (fromHigh == fromLow) return toLow
        const v = (value - fromLow) * (toHigh - toLow) / (fromHigh - fromLow) + toLow
        return Math.constrain(v, Math.min(toLow, toHigh), Math.max(toLow, toHigh))
    }

    // ---------------- Sensor control

    /**
     * Steer a sprite by tilting the micro:bit (uses the accelerometer)
     */
    //% group="Sensor Control" weight=100
    //% blockId=steam_tilt block="tilt to move %sprite=variables_get(mySprite) with speed %speed || using %axes"
    //% speed.defl=100
    //% expandableArgumentMode="toggle"
    export function moveWithTilt(sprite: Sprite, speed: number, axes: TiltAxes = TiltAxes.Both) {
        steamEngine.tiltSprite = sprite
        steamEngine.tiltSpeed = Math.abs(speed)
        steamEngine.tiltAxes = axes
        steamEngine.ensureStarted()
    }

    /**
     * Stop steering with tilt
     */
    //% group="Sensor Control" weight=90
    //% blockId=steam_tilt_stop block="stop tilt control"
    export function stopTilt() {
        steamEngine.tiltSprite = null
    }

    /**
     * Switch the background between two colors based on the light sensor (day/night!)
     */
    //% group="Sensor Control" weight=80
    //% blockId=steam_daynight block="day/night background: day %day=colorindexpicker night %night=colorindexpicker || when light below %threshold"
    //% day.defl=9 night.defl=8 threshold.defl=60
    //% expandableArgumentMode="toggle" inlineInputMode=inline
    export function dayNightBackground(day: number, night: number, threshold: number = 60) {
        _dayColor = day
        _nightColor = night
        _lightThreshold = threshold
        if (!_dayNightOn) {
            _dayNightOn = true
            arcade.onUpdateInterval(500, () => {
                if (_dayNightOn)
                    steamEngine.bgColor = input.lightLevel() < _lightThreshold ? _nightColor : _dayColor
            })
        }
    }
    let _dayNightOn = false
    let _dayColor = 9
    let _nightColor = 8
    let _lightThreshold = 60

    // ---------------- Meters

    class Meter {
        constructor(public label: string, public value: number, public min: number, public max: number, public color: number) { }
    }
    let meters: Meter[] = [null, null, null, null]
    let hudAdded = false

    function ensureHud() {
        if (hudAdded) return
        hudAdded = true
        steamEngine.hudDrawers.push(drawHud)
        steamEngine.ensureStarted()
    }

    /**
     * Show a live bar meter (slots 1-4) at the bottom of the screen — e.g. a light, temperature or fuel gauge
     */
    //% group="Meters" weight=100
    //% blockId=steam_meter block="show meter %slot label %label value %value from %min to %max color %color=colorindexpicker"
    //% slot.min=1 slot.max=4 slot.defl=1 label.defl="LIGHT" min.defl=0 max.defl=255 color.defl=5
    //% inlineInputMode=inline
    export function showMeter(slot: number, label: string, value: number, min: number, max: number, color: number) {
        slot = Math.constrain(Math.round(slot), 1, 4)
        meters[slot - 1] = new Meter(label, value, min, max, color)
        ensureHud()
    }

    /**
     * Hide a meter
     */
    //% group="Meters" weight=90
    //% blockId=steam_meter_hide block="hide meter %slot"
    //% slot.min=1 slot.max=4 slot.defl=1
    export function hideMeter(slot: number) {
        slot = Math.constrain(Math.round(slot), 1, 4)
        meters[slot - 1] = null
    }

    // ---------------- Graph

    let graphOn = false
    let graphValues: number[] = []
    let graphColor = 7
    let graphMin = 0
    let graphMax = 255
    const GRAPH_H = 30

    /**
     * Add a value to the live scrolling graph at the bottom of the screen
     */
    //% group="Graph" weight=100
    //% blockId=steam_plot block="plot %value on graph from %min to %max color %color=colorindexpicker"
    //% min.defl=0 max.defl=255 color.defl=7
    //% inlineInputMode=inline
    export function plot(value: number, min: number, max: number, color: number) {
        graphOn = true
        graphMin = min
        graphMax = max
        graphColor = color
        graphValues.push(value)
        if (graphValues.length > steamEngine.SCREEN_W) graphValues.shift()
        ensureHud()
    }

    /**
     * Hide the graph and clear its data
     */
    //% group="Graph" weight=90
    //% blockId=steam_plot_clear block="clear graph"
    export function clearGraph() {
        graphOn = false
        graphValues = []
    }

    function drawHud(scr: Bitmap) {
        const H = steamEngine.SCREEN_H
        const W = steamEngine.SCREEN_W
        let bottom = H
        if (graphOn && graphValues.length > 0) {
            const top = H - GRAPH_H
            scr.fillRect(0, top, W, GRAPH_H, 15)
            scr.drawLine(0, top, W - 1, top, 11)
            const n = graphValues.length
            let prevY = -1
            for (let i = 0; i < n; i++) {
                const y = Math.round(scale(graphValues[i], graphMin, graphMax, H - 2, top + 2))
                const x = W - n + i
                if (prevY >= 0) scr.drawLine(x - 1, prevY, x, y, graphColor)
                else scr.setPixel(x, y, graphColor)
                prevY = y
            }
            scr.print("" + Math.round(graphValues[n - 1]), 2, top + 2, graphColor)
            bottom = top
        }
        for (let i = 0; i < 4; i++) {
            const m = meters[i]
            if (!m) continue
            bottom -= 10
            const labelW = Math.min(m.label.length, 6) * 6
            scr.fillRect(0, bottom, W, 10, 15)
            scr.print(m.label.substr(0, 6), 2, bottom + 1, 1)
            const bx = labelW + 6
            const bw = W - bx - 32
            scr.drawRect(bx, bottom + 1, bw, 8, 1)
            const fill = Math.round(scale(m.value, m.min, m.max, 0, bw - 2))
            if (fill > 0) scr.fillRect(bx + 1, bottom + 2, fill, 6, m.color)
            scr.print("" + Math.round(m.value), W - 28, bottom + 1, m.color)
        }
    }
}

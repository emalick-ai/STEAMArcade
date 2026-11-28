/**
 * Retro arcade sound with 4 independent channels.
 * Each channel plays its own queue of sounds, so music on one channel
 * and sound effects on the others can play at the same time
 * (the micro:bit V2 speaker mixes them together).
 */
//% color="#e63022" weight=94 icon="\uf001" block="Arcade Sound"
//% groups='["Effects", "Tones", "Music", "Control"]'
namespace arcadeSound {
    const CHANNELS = 4
    const MAX_QUEUE = 24
    const EVENT_SRC = 0x5A10

    class Channel {
        sounds: music.Playable[]
        rests: number[]
        busy: boolean
        started: boolean
        constructor(public id: number) {
            this.sounds = []
            this.rests = []
            this.busy = false
            this.started = false
        }

        enqueue(snd: music.Playable, restMs: number) {
            if (this.sounds.length >= MAX_QUEUE) return
            this.sounds.push(snd)
            this.rests.push(restMs)
            this.start()
            control.raiseEvent(EVENT_SRC, this.id)
        }

        clear() {
            this.sounds = []
            this.rests = []
        }

        idle(): boolean {
            return !this.busy && this.sounds.length == 0
        }

        private start() {
            if (this.started) return
            this.started = true
            control.runInParallel(() => {
                while (true) {
                    if (this.sounds.length == 0) {
                        this.busy = false
                        control.waitForEvent(EVENT_SRC, this.id)
                        continue
                    }
                    this.busy = true
                    const snd = this.sounds.shift()
                    const rest = this.rests.shift()
                    if (snd) music.play(snd, music.PlaybackMode.UntilDone)
                    else basic.pause(rest)
                }
            })
        }
    }

    let channels: Channel[] = null

    function getChannel(ch: SoundChannel): Channel {
        if (!channels) {
            channels = []
            for (let i = 1; i <= CHANNELS; i++) channels.push(new Channel(i))
        }
        if (ch >= 1 && ch <= CHANNELS) return channels[ch - 1]
        // auto: first idle channel, else the one with the shortest queue
        let best = channels[0]
        for (const c of channels) {
            if (c.idle()) return c
            if (c.sounds.length < best.sounds.length) best = c
        }
        return best
    }

    function fx(wave: WaveShape, f0: number, f1: number, ms: number, curve: InterpolationCurve = InterpolationCurve.Linear, effect: SoundExpressionEffect = SoundExpressionEffect.None): music.Playable {
        return music.createSoundExpression(wave, f0, f1, 255, 0, ms, effect, curve)
    }

    function fxHold(wave: WaveShape, f0: number, f1: number, ms: number): music.Playable {
        return music.createSoundExpression(wave, f0, f1, 200, 180, ms, SoundExpressionEffect.None, InterpolationCurve.Linear)
    }

    /**
     * Play a built-in retro sound effect
     */
    //% group="Effects" weight=100
    //% blockId=steam_sound_play block="play %sound || on channel %channel"
    //% expandableArgumentMode="toggle"
    export function play(sound: RetroSound, channel: SoundChannel = SoundChannel.Auto) {
        const c = getChannel(channel)
        switch (sound) {
            case RetroSound.Jump:
                c.enqueue(fx(WaveShape.Square, 220, 660, 160, InterpolationCurve.Logarithmic), 0); break
            case RetroSound.Coin:
                c.enqueue(fxHold(WaveShape.Square, 988, 988, 70), 0)
                c.enqueue(fx(WaveShape.Square, 1319, 1319, 220), 0); break
            case RetroSound.PowerUp:
                c.enqueue(fxHold(WaveShape.Square, 392, 523, 90), 0)
                c.enqueue(fxHold(WaveShape.Square, 523, 659, 90), 0)
                c.enqueue(fx(WaveShape.Square, 659, 1047, 200), 0); break
            case RetroSound.Hit:
                c.enqueue(fx(WaveShape.Noise, 400, 80, 140), 0); break
            case RetroSound.Laser:
                c.enqueue(fx(WaveShape.Sawtooth, 1600, 200, 180, InterpolationCurve.Curve), 0); break
            case RetroSound.Explosion:
                c.enqueue(fx(WaveShape.Noise, 900, 40, 600, InterpolationCurve.Logarithmic), 0); break
            case RetroSound.Blip:
                c.enqueue(fx(WaveShape.Square, 880, 880, 50), 0); break
            case RetroSound.Win:
                c.enqueue(fxHold(WaveShape.Square, 523, 523, 120), 0)
                c.enqueue(fxHold(WaveShape.Square, 659, 659, 120), 0)
                c.enqueue(fxHold(WaveShape.Square, 784, 784, 120), 0)
                c.enqueue(fx(WaveShape.Square, 1047, 1047, 400, InterpolationCurve.Linear, SoundExpressionEffect.Vibrato), 0); break
            case RetroSound.Lose:
                c.enqueue(fxHold(WaveShape.Triangle, 392, 392, 200), 0)
                c.enqueue(fxHold(WaveShape.Triangle, 370, 370, 200), 0)
                c.enqueue(fxHold(WaveShape.Triangle, 349, 349, 200), 0)
                c.enqueue(fx(WaveShape.Triangle, 330, 165, 600, InterpolationCurve.Linear, SoundExpressionEffect.Vibrato), 0); break
        }
    }

    /**
     * Play a tone that slides from one frequency to another (a sound "sweep")
     */
    //% group="Tones" weight=100
    //% blockId=steam_sound_tone block="play %wave tone from %startHz Hz to %endHz Hz for %ms ms || on channel %channel"
    //% startHz.defl=440 endHz.defl=880 ms.defl=200
    //% expandableArgumentMode="toggle" inlineInputMode=inline
    export function playTone(wave: WaveShape, startHz: number, endHz: number, ms: number, channel: SoundChannel = SoundChannel.Auto) {
        getChannel(channel).enqueue(fxHold(wave, startHz, endHz, Math.max(10, ms)), 0)
    }

    /**
     * Play a melody on a channel. Write notes like "C4 E4 G4 C5". Use "-" for a rest
     * and add ":2" to hold a note for 2 beats (for example "G4:2").
     */
    //% group="Music" weight=100
    //% blockId=steam_sound_melody block="play melody %melody at tempo %bpm (bpm) with %wave || on channel %channel"
    //% melody.defl="C4 E4 G4 C5:2 - G4 C5:2" bpm.defl=140 wave.defl=WaveShape.Square
    //% expandableArgumentMode="toggle" inlineInputMode=inline
    export function playMelody(melody: string, bpm: number, wave: WaveShape = WaveShape.Square, channel: SoundChannel = SoundChannel.Auto) {
        const c = getChannel(channel)
        const beat = Math.idiv(60000, Math.max(20, bpm))
        const parts = melody.split(" ")
        for (const raw of parts) {
            if (!raw) continue
            let token = raw
            let beats = 1
            const colon = token.indexOf(":")
            if (colon >= 0) {
                beats = parseFloat(token.substr(colon + 1))
                if (!(beats > 0)) beats = 1
                token = token.substr(0, colon)
            }
            const ms = Math.max(10, Math.round(beat * beats))
            const hz = noteToHz(token)
            if (hz <= 0) c.enqueue(null, ms)
            else c.enqueue(music.createSoundExpression(wave, hz, hz, 200, 120, ms, SoundExpressionEffect.None, InterpolationCurve.Linear), 0)
        }
    }

    /**
     * Frequency (Hz) of a note name like "A4" or "C#5". Returns 0 for a rest.
     */
    //% group="Music" weight=80
    //% blockId=steam_sound_notehz block="frequency of note %note"
    //% note.defl="A4"
    export function noteToHz(note: string): number {
        if (!note || note == "-" || note == "r" || note == "R") return 0
        const names = "C D EF G A B"
        const letter = note.charAt(0).toUpperCase()
        let semis = names.indexOf(letter)
        if (semis < 0 || letter == " ") return 0
        let i = 1
        if (note.charAt(i) == "#") { semis++; i++ }
        else if (note.charAt(i) == "b") { semis--; i++ }
        let octave = 4
        if (i < note.length) octave = parseInt(note.substr(i))
        const midi = (octave + 1) * 12 + semis
        return Math.round(440 * Math.pow(2, (midi - 69) / 12))
    }

    /**
     * True when nothing is playing or waiting on a channel
     */
    //% group="Control" weight=90
    //% blockId=steam_sound_idle block="channel %channel is idle"
    //% channel.defl=SoundChannel.One
    export function isIdle(channel: SoundChannel): boolean {
        if (channel == SoundChannel.Auto) {
            for (let i = 1; i <= CHANNELS; i++) if (!getChannel(i).idle()) return false
            return true
        }
        return getChannel(channel).idle()
    }

    /**
     * Stop all sounds and clear every channel
     */
    //% group="Control" weight=100
    //% blockId=steam_sound_stopall block="stop all arcade sounds"
    export function stopAll() {
        if (channels) for (const c of channels) c.clear()
        music.stopAllSounds()
    }

    /**
     * Set the speaker volume (0-255)
     */
    //% group="Control" weight=80
    //% blockId=steam_sound_volume block="set arcade volume %v"
    //% v.min=0 v.max=255 v.defl=128
    export function setVolume(v: number) {
        music.setVolume(v)
    }
}

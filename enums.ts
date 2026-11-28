/**
 * STEAM Arcade — shared enums
 */

enum SpriteKind {
    //% block="player"
    Player = 1,
    //% block="enemy"
    Enemy = 2,
    //% block="food"
    Food = 3,
    //% block="projectile"
    Projectile = 4,
    //% block="goal"
    Goal = 5,
    //% block="hazard"
    Hazard = 6,
    //% block="friend"
    Friend = 7,
    //% block="item"
    Item = 8,
    //% block="particle"
    Particle = 9,
    //% block="text"
    Text = 10
}

enum SpriteProp {
    //% block="x"
    X,
    //% block="y"
    Y,
    //% block="vx (velocity x)"
    VX,
    //% block="vy (velocity y)"
    VY,
    //% block="ax (acceleration x)"
    AX,
    //% block="ay (acceleration y)"
    AY,
    //% block="fx (friction x)"
    FX,
    //% block="fy (friction y)"
    FY,
    //% block="left"
    Left,
    //% block="right"
    Right,
    //% block="top"
    Top,
    //% block="bottom"
    Bottom,
    //% block="z (layer)"
    Z,
    //% block="width"
    Width,
    //% block="height"
    Height,
    //% block="lifespan (ms)"
    Lifespan,
    //% block="data"
    Data
}

enum SpriteFlagOpt {
    //% block="stay in screen"
    StayInScreen = 1,
    //% block="bounce on wall"
    BounceOnWall = 2,
    //% block="ghost (no collisions)"
    Ghost = 4,
    //% block="invisible"
    Invisible = 8,
    //% block="auto destroy off screen"
    AutoDestroy = 16,
    //% block="relative to camera"
    RelativeToCamera = 32
}

enum CollisionSide {
    //% block="left"
    Left = 1,
    //% block="right"
    Right = 2,
    //% block="top"
    Top = 4,
    //% block="bottom"
    Bottom = 8
}

enum DestroyEffect {
    //% block="none"
    None,
    //% block="burst"
    Burst,
    //% block="sparkle"
    Sparkle
}

enum TileScale {
    //% block="8x8"
    Eight = 8,
    //% block="16x16"
    Sixteen = 16
}

enum GameResult {
    //% block="win"
    Win,
    //% block="lose"
    Lose
}

enum RetroSound {
    //% block="jump"
    Jump,
    //% block="coin"
    Coin,
    //% block="power up"
    PowerUp,
    //% block="hit"
    Hit,
    //% block="laser"
    Laser,
    //% block="explosion"
    Explosion,
    //% block="blip"
    Blip,
    //% block="win jingle"
    Win,
    //% block="lose jingle"
    Lose
}

enum SoundChannel {
    //% block="auto"
    Auto = 0,
    //% block="1"
    One = 1,
    //% block="2"
    Two = 2,
    //% block="3"
    Three = 3,
    //% block="4"
    Four = 4
}

enum SteamSensor {
    //% block="tilt x"
    TiltX,
    //% block="tilt y"
    TiltY,
    //% block="light level"
    Light,
    //% block="temperature (°C)"
    Temperature,
    //% block="sound level"
    Sound,
    //% block="compass heading"
    Compass,
    //% block="acceleration strength"
    Strength
}

enum TiltAxes {
    //% block="left/right and up/down"
    Both,
    //% block="left/right only"
    Horizontal,
    //% block="up/down only"
    Vertical
}

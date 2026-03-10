let cas1 = 0
let stav = 0
let n = 0
let strip = neopixel.create(DigitalPin.P8, 1, NeoPixelMode.RGB)
basic.forever(function () {
    if (smarthome.PIR(DigitalPin.P1)) {
        stav = 1
        cas1 = control.millis()
    } else {
        stav = 0
        n += 1
    }
    if (stav == 1) {
        servos.P2.setAngle(0)
        strip.showColor(neopixel.colors(NeoPixelColors.White))
    } else {
        servos.P2.setAngle(180)
    }
    if (stav == 0 && control.millis() - cas1 > 5000) {
        strip.showColor(neopixel.colors(NeoPixelColors.Black))
    }
})

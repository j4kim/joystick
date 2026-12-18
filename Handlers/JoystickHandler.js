const Handler = require("./Handler");
const Joystick = require("../Joystick");

class JoystickHandler extends Handler {
    constructor(debug = false) {
        super();
        this.joystick = new Joystick(debug);
    }

    switch() {
        this.joystick.disconnect();
        return super.switch();
    }
}

module.exports = JoystickHandler;

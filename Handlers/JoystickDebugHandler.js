const Handler = require("./Handler");
const Joystick = require("../Joystick");

class JoystickDebugHandler extends Handler {
    constructor() {
        super();
        this.joystick = new Joystick(true);
    }

    switch() {
        this.joystick.disconnect();
        return super.switch();
    }
}

module.exports = JoystickDebugHandler;

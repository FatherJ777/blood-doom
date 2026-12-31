// The part of SDL for the keyboard, the mouse and controllers. Touches of a screen act as a controller and a mouse.

const QUIT = 0x100, WINDOW = 0x200, KEY_DOWN = 0x300, KEY_UP = 0x301, MOTION = 0x400, BUTTON_DOWN = 0x401, BUTTON_UP = 0x402;
const WHEEL = 0x403, PAD_DOWN = 0x651, PAD_UP = 0x652, PAD_ADDED = 0x653, PAD_REMOVED = 0x654;
const FOCUS_GAINED = 12, FOCUS_LOST = 13;
/// The bytes of an SDL_Event.
const EVENT = 56;

/// The places on the keyboard in SDL's numbers.
const CODES = {
    Digit0: 39, Enter: 40, Escape: 41, Backspace: 42, Tab: 43, Space: 44, Minus: 45, Equal: 46, BracketLeft: 47, BracketRight: 48,
    Backslash: 49, IntlHash: 50, Semicolon: 51, Quote: 52, Backquote: 53, Comma: 54, Period: 55, Slash: 56, CapsLock: 57,
    PrintScreen: 70, ScrollLock: 71, Pause: 72, Insert: 73, Home: 74, PageUp: 75, Delete: 76, End: 77, PageDown: 78, ArrowRight: 79,
    ArrowLeft: 80, ArrowDown: 81, ArrowUp: 82, NumpadDivide: 84, NumpadMultiply: 85, NumpadSubtract: 86, NumpadAdd: 87,
    NumpadEnter: 88, Numpad5: 93, ControlLeft: 224, ShiftLeft: 225, AltLeft: 226, ControlRight: 228, ShiftRight: 229, AltRight: 230,
};
for (let i = 0; i < 26; i++) CODES[`Key${String.fromCharCode(65 + i)}`] = 4 + i;
for (let i = 1; i < 10; i++) CODES[`Digit${i}`] = 29 + i;
for (let i = 1; i < 13; i++) CODES[`F${i}`] = 57 + i;
/// These stay with the browser: its full screen and its tools.
const LEFT_ALONE = ["F11", "F12"];

/// SDL's numbers of the buttons of a standard controller, in the order of the browser. The two triggers are axes.
const PAD_BUTTONS = [0, 1, 2, 3, 9, 10, -1, -1, 4, 6, 7, 8, 11, 12, 13, 14, 5, 20];
const LEFT_TRIGGER = 4, RIGHT_TRIGGER = 5;
/// The place of the touch controls in the list of controllers.
const TOUCH = 100;

export class Input {
    calls = [
        "SDL_PumpEvents", "SDL_PeepEvents", "SDL_PollEvent", "SDL_SetRelativeMouseMode", "SDL_ShowCursor", "SDL_GameControllerOpen",
        "SDL_GameControllerClose", "SDL_GameControllerGetAttached", "SDL_GameControllerGetAxis", "SDL_GameControllerGetType",
        "SDL_GameControllerRumble", "SDL_GameControllerSendEffect", "SDL_strlen", "SDL_strlcpy", "SDL_free",
    ];

    constructor(canvas) {
        this.canvas = canvas;
        this.events = [];
        this.held = new Set();
        /// Whether the game wants the mouse for itself.
        this.wanted = false;
        this.pads = new Map();
        this.touch = null;
        this.on = false;
        /// Called at the first button of a controller.
        this.onPad = () => {};
        /// Whether nobody has pressed anything yet.
        this.fresh = true;
        /// What the browser is told when the game takes or frees the mouse.
        this.onMouse = () => {};
        const listen = (target, name, act) => target.addEventListener(name, (e) => { if (this.on) act(e); }, { passive: false });
        listen(window, "keydown", (e) => this.key(e, true));
        listen(window, "keyup", (e) => this.key(e, false));
        listen(canvas, "mousedown", (e) => {
            e.preventDefault();
            window.focus();
            const first = this.fresh;
            this.fresh = false;
            // The first click opens the menu of the title.
            if (this.wanted && !this.locked && !first) {
                this.lock();
                // Without the mouse, the game would shoot at a click that only takes it.
                if (this.canLock) return;
            }
            this.button(e, true);
        });
        listen(window, "mouseup", (e) => this.button(e, false));
        listen(window, "mousemove", (e) => {
            if (e.sourceCapabilities?.firesTouchEvents) return;
            this.move(this.place(e), e.movementX, e.movementY);
        });
        listen(canvas, "wheel", (e) => {
            e.preventDefault();
            // A touchpad sends many small steps.
            this.rolled = (this.rolled || 0) + (e.deltaMode ? e.deltaY * 40 : e.deltaY);
            if (Math.abs(this.rolled) < 40) return;
            const up = this.rolled < 0 ? 1 : -1;
            this.rolled = 0;
            this.push(WHEEL, [[20, up]]);
        });
        listen(canvas, "contextmenu", (e) => e.preventDefault());
        listen(window, "blur", () => this.focus(false));
        listen(window, "focus", () => this.focus(true));
        listen(document, "pointerlockchange", () => {
            const lost = this.wasLocked && !this.locked;
            this.wasLocked = this.locked;
            // The browser frees the mouse at Escape and keeps the key to itself. The menu opens all the same.
            if (lost && this.wanted && document.hasFocus()) this.press(41);
        });
        // Control and W would close the page of somebody who shoots and walks with these keys.
        listen(window, "beforeunload", (e) => { if (this.held.has("ControlLeft") || this.held.has("ControlRight")) e.preventDefault(); });
    }

    /// From now on the game gets what happens.
    start() {
        this.events = [];
        this.on = this.fresh = true;
        this.push(WINDOW, [], FOCUS_GAINED);
        this.pads.clear();
        this.opened = undefined;
        this.touch?.begin();
    }
    stop() {
        this.on = false;
        this.held.clear();
        this.wanted = false;
        if (this.locked) document.exitPointerLock();
        if (this.touch) this.touch.buttons.hidden = true;
    }

    get canLock() { return !!this.canvas.requestPointerLock && !this.touch?.used; }
    get locked() { return document.pointerLockElement === this.canvas; }
    lock() {
        if (!this.canLock || this.locked) return;
        // Without the system's acceleration, if the browser can.
        const asked = this.canvas.requestPointerLock({ unadjustedMovement: true });
        asked?.catch?.((e) => { if (e.name === "NotSupportedError") this.canvas.requestPointerLock()?.catch?.(() => {}); });
    }

    /// `fields` are 32-bit numbers with their places in the event.
    push(kind, fields, detail) {
        if (this.events.length > 4000) this.events.shift();
        this.events.push({ kind, fields, detail });
    }
    write(event, at) {
        const view = this.program.view;
        for (let i = 0; i < EVENT; i += 4) view.setUint32(at + i, 0, true);
        view.setUint32(at, event.kind, true);
        if (event.detail !== undefined) view.setUint32(at + 12, event.detail, true);
        for (const [place, value] of event.fields) view.setInt32(at + place, value, true);
    }

    key(e, down) {
        const code = CODES[e.code];
        if (code === undefined || LEFT_ALONE.includes(e.code) || e.metaKey && down) return;
        if (e.target instanceof HTMLInputElement) return;
        e.preventDefault();
        this.fresh = false;
        if (down) this.held.add(e.code); else this.held.delete(e.code);
        // Reloading and the like are not for the game.
        this.push(down ? KEY_DOWN : KEY_UP, [[16, code]], (down ? 1 : 0) | (e.repeat ? 1 << 8 : 0));
        if (down && this.wanted && !this.locked) this.lock();
    }
    press(code) {
        this.push(KEY_DOWN, [[16, code]], 1);
        this.push(KEY_UP, [[16, code]], 0);
    }
    /// The place in pixels of the picture.
    place(e) {
        const box = this.canvas.getBoundingClientRect();
        return [(e.clientX - box.left) * this.canvas.width / box.width, (e.clientY - box.top) * this.canvas.height / box.height].map(Math.round);
    }
    button(e, down) {
        const number = [1, 2, 3][e.button];
        if (!number) return;
        const [x, y] = this.place(e);
        this.push(down ? BUTTON_DOWN : BUTTON_UP, [[16, number], [20, x], [24, y]]);
    }
    move([x, y], right, down) {
        if (this.wanted && !this.locked && !this.touch?.used) return;
        this.push(MOTION, [[20, x], [24, y], [28, Math.round(right)], [32, Math.round(down)]]);
    }
    focus(gained) {
        this.held.clear();
        this.push(WINDOW, [], gained ? FOCUS_GAINED : FOCUS_LOST);
    }

    // The program counts these addresses and sizes in 64 bits.
    length(at) { return this.program.bytes.indexOf(0, Number(at)) - Number(at); }
    SDL_strlen(at) { return BigInt(this.length(at)); }
    SDL_strlcpy(to, from, size) {
        const length = Math.min(this.length(from), Number(size) - 1);
        this.program.bytes.copyWithin(to >>> 0, Number(from), Number(from) + length);
        this.program.bytes[(to >>> 0) + length] = 0;
        return BigInt(length);
    }
    SDL_free(at) { this.program.exports.blood_free(Number(at), this.length(at) + 1); }

    SDL_PumpEvents() { this.readPads(); }
    /// Only looks at the movements of the mouse.
    SDL_PeepEvents(events, count, _action, first, last) {
        let found = 0;
        for (const event of this.events) {
            if (event.kind < first || event.kind > last) continue;
            if (found === count) break;
            this.write(event, (events >>> 0) + found * EVENT);
            found += 1;
        }
        return found;
    }
    SDL_PollEvent(at) {
        if (!this.events.length) this.readPads();
        const event = this.events.shift();
        if (!event) return 0;
        this.write(event, at >>> 0);
        return 1;
    }

    SDL_SetRelativeMouseMode(on) {
        this.wanted = !!on;
        if (on) this.lock(); else if (this.locked) document.exitPointerLock();
        this.onMouse(this.wanted);
        return 0;
    }
    SDL_ShowCursor(on) {
        this.canvas.style.cursor = on ? "default" : "none";
        return 0;
    }

    /// Controllers have no events in a browser, so this compares them with the last time.
    readPads() {
        const now = [...(navigator.getGamepads?.() ?? [])].filter((pad) => pad?.connected && pad.mapping === "standard");
        for (const pad of now) {
            const before = this.pads.get(pad.index);
            const held = pad.buttons.map((button) => button.pressed);
            this.pads.set(pad.index, held);
            // It counts from its first button on, before which many browsers do not show it, and takes the place of the touches.
            if (this.opened !== pad.index) {
                if (this.opened !== undefined && this.opened !== TOUCH || !held.includes(true)) continue;
                if (this.opened === TOUCH) { this.opened = undefined; this.push(PAD_REMOVED, []); }
                this.push(PAD_ADDED, [[8, pad.index]]);
                continue;
            }
            for (let i = 0; i < held.length; i++) if (held[i] !== !!before?.[i]) this.padButton(PAD_BUTTONS[i] ?? -1, held[i]);
        }
        for (const index of this.pads.keys()) {
            if (now.some((pad) => pad.index === index)) continue;
            this.pads.delete(index);
            if (this.opened === index) this.push(PAD_REMOVED, []);
        }
    }
    padButton(number, down) { if (number >= 0) this.push(down ? PAD_DOWN : PAD_UP, [], number); }
    device(pad) { return navigator.getGamepads?.()[pad - 1]; }

    // The number that the game has for a controller is one more than its place, because 0 is none.
    SDL_GameControllerOpen(index) {
        this.opened = index;
        if (index !== TOUCH) this.onPad();
        return index + 1;
    }
    SDL_GameControllerClose() { this.opened = undefined; }
    SDL_GameControllerGetAttached(pad) { return pad - 1 === TOUCH ? (this.opened === TOUCH ? 1 : 0) : this.device(pad)?.connected ? 1 : 0; }
    SDL_GameControllerGetAxis(pad, number) {
        if (pad - 1 === TOUCH) return Math.round((this.touch.axes[number] ?? 0) * 32767);
        const device = this.device(pad);
        if (!device) return 0;
        const value = number === LEFT_TRIGGER ? device.buttons[6]?.value : number === RIGHT_TRIGGER ? device.buttons[7]?.value : device.axes[number];
        return Math.round((value ?? 0) * 32767);
    }
    SDL_GameControllerGetType(pad) { return pad - 1 === TOUCH ? 0 : /054c|playstation|dualsense|dualshock/i.test(this.device(pad)?.id ?? "") ? 7 : 1; }
    /// A page cannot reach the triggers.
    SDL_GameControllerSendEffect() { return -1; }
    SDL_GameControllerRumble(pad, low, high, duration) {
        if (pad - 1 === TOUCH) { if (low > 30000) navigator.vibrate?.(40); return 0; }
        this.device(pad)?.vibrationActuator?.playEffect?.("dual-rumble", { duration, strongMagnitude: (low >>> 0 & 65535) / 65535, weakMagnitude: (high >>> 0 & 65535) / 65535 })?.catch?.(() => {});
        return 0;
    }
}

/// Fingers on the picture: the left half walks, the right half turns, and buttons do the rest.
export class Touch {
    constructor(input, buttons) {
        this.input = input;
        this.axes = [0, 0, 0, 0, 0, 0];
        this.used = false;
        this.fingers = new Map();
        input.touch = this;
        const canvas = input.canvas;
        this.knob = buttons.querySelector("[data-knob]");
        this.buttons = buttons;
        window.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "touch") this.used = true;
            this.begin();
        }, true);
        // A finger can be gone before the page hears of it.
        const hold = (e) => { try { e.target.setPointerCapture(e.pointerId); } catch {} };
        const listen = (target, name, act) => target.addEventListener(name, (e) => {
            if (e.pointerType !== "touch" || !input.on) return;
            e.preventDefault();
            act(e);
        });
        listen(canvas, "pointerdown", (e) => {
            hold(e);
            const [x, y] = [e.clientX, e.clientY];
            if (!input.wanted) {
                // A menu: a finger is a mouse.
                input.move(input.place(e), 1, 0);
                this.fingers.set(e.pointerId, { menu: true });
                return;
            }
            const walks = x < innerWidth / 2 && ![...this.fingers.values()].some((finger) => finger.walks);
            this.fingers.set(e.pointerId, { walks, x, y, lastX: x });
            if (walks) this.show(x, y, 0, 0);
        });
        listen(canvas, "pointermove", (e) => {
            const finger = this.fingers.get(e.pointerId);
            if (!finger) return;
            if (finger.menu) return input.move(input.place(e), 1, 0);
            if (finger.walks) {
                const reach = 56;
                const far = Math.max(Math.hypot(e.clientX - finger.x, e.clientY - finger.y), reach);
                // The sticks of a controller do nothing near the middle.
                [this.axes[0], this.axes[1]] = [(e.clientX - finger.x) / far, (e.clientY - finger.y) / far].map((v) => Math.sign(v) * Math.min(0.2 + Math.abs(v) * 0.8, 1));
                this.show(finger.x, finger.y, this.axes[0] * reach, this.axes[1] * reach);
            } else {
                input.move([0, 0], (e.clientX - finger.lastX) * 3, 0);
                finger.lastX = e.clientX;
            }
        });
        for (const name of ["pointerup", "pointercancel"]) listen(canvas, name, (e) => {
            const finger = this.fingers.get(e.pointerId);
            this.fingers.delete(e.pointerId);
            const first = input.fresh;
            input.fresh = false;
            if (name === "pointerup" && (first || finger?.menu && !input.wanted)) {
                const [x, y] = input.place(e);
                input.push(BUTTON_DOWN, [[16, 1], [20, x], [24, y]]);
                input.push(BUTTON_UP, [[16, 1], [20, x], [24, y]]);
            }
            if (finger?.walks) {
                this.axes[0] = this.axes[1] = 0;
                this.knob.hidden = true;
            }
        });
        for (const button of buttons.querySelectorAll("[data-pad], [data-axis]")) {
            const act = (down) => {
                button.classList.toggle("held", down);
                if (button.dataset.axis) this.axes[button.dataset.axis] = down ? 1 : 0;
                else input.padButton(Number(button.dataset.pad), down);
            };
            listen(button, "pointerdown", (e) => { hold(e); act(true); });
            listen(button, "pointerup", () => act(false));
            listen(button, "pointercancel", () => act(false));
        }
    }
    /// Shows the buttons once a finger has been there.
    begin() {
        if (!this.used || !this.input.on || !this.buttons.hidden) return;
        this.buttons.hidden = false;
        if (this.input.opened === undefined) this.input.push(PAD_ADDED, [[8, TOUCH]]);
    }
    show(x, y, right, down) {
        this.knob.hidden = false;
        this.knob.style.transform = `translate(${x}px, ${y}px)`;
        this.knob.firstElementChild.style.transform = `translate(${right}px, ${down}px)`;
    }
}

// The part of SDL for the window and its picture. The graphics card enlarges the picture.

const WINDOW = 1, RENDERER = 2, TEXTURE = 3;
const FULLSCREEN = 0x1001;
/// The parts of the monitor's pixels that the picture can have in each direction. A slow computer goes down one by one.
const SCALES = [1, 0.8, 0.65, 0.5, 0.4];
/// The milliseconds that a picture can take, so that 60 come in a second, and over how many pictures they count.
const MOST_TIME = 13, COUNTED = 90;
/// More pixels come back when a picture with them would take less than this, so many times in a row.
const LITTLE_TIME = 10, IN_A_ROW = 4;

const CORNERS = `#version 300 es
in vec2 corner; out vec2 at;
uniform vec4 place;
void main() {
    at = corner;
    vec2 p = place.xy + corner * place.zw;
    gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`;
// All pixels of the picture keep the same size: only the edge between two of them is blended.
const PIXELS = `#version 300 es
precision highp float;
in vec2 at; out vec4 colour;
uniform sampler2D picture; uniform vec2 size; uniform vec2 enlarged;
void main() {
    vec2 p = at * size, off = fract(p) - 0.5;
    vec2 flat_part = 0.5 - 0.5 / enlarged;
    vec2 sharp = floor(p) + 0.5 + (off - clamp(off, -flat_part, flat_part)) * enlarged;
    // The game's pixels have blue in the lowest byte.
    colour = vec4(texture(picture, sharp / size).bgr, 1.0);
}`;

export class Screen {
    calls = [
        "SDL_Init", "SDL_Quit", "SDL_SetHint", "SDL_GetError", "SDL_GetCurrentVideoDriver", "SDL_CreateWindow", "SDL_CreateRenderer",
        "SDL_DestroyRenderer", "SDL_CreateTexture", "SDL_DestroyTexture", "SDL_UpdateTexture", "SDL_LockTexture", "SDL_UnlockTexture",
        "SDL_SetTextureScaleMode", "SDL_SetRenderTarget", "SDL_RenderCopy", "SDL_RenderClear", "SDL_RenderFlush", "SDL_RenderPresent",
        "SDL_RenderSetVSync", "SDL_GetRendererOutputSize", "SDL_GetWindowFlags", "SDL_SetWindowFullscreen", "SDL_GetWindowDisplayIndex",
        "SDL_GetCurrentDisplayMode", "SDL_GetPerformanceCounter", "SDL_GetPerformanceFrequency", "SDL_Delay", "SDL_memcpy",
        "SDL_ShowSimpleMessageBox", "SDL_OpenURL", "SDL_GetWindowSize", "SDL_DestroyWindow", "SDL_GL_SetAttribute", "SDL_GL_CreateContext",
        "SDL_GL_DeleteContext", "SDL_GL_GetProcAddress", "SDL_GL_SetSwapInterval", "SDL_GL_GetDrawableSize", "SDL_GL_SwapWindow",
    ];

    constructor(canvas, onMessage) {
        this.canvas = canvas;
        this.onMessage = onMessage;
        this.synced = true;
        this.pictures = 0;
        this.full = false;
        this.scale = 0;
        this.quick = 0;
        this.words = new Map();
        const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, desynchronized: true, powerPreference: "high-performance" });
        if (!gl) throw new Error("This browser has no WebGL 2, which the game needs for its picture.");
        this.gl = gl;
        this.prepare();
        canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
        canvas.addEventListener("webglcontextrestored", () => this.prepare());
        // A timer waits at least 4 milliseconds in a page. A message comes at once.
        this.channel = new MessageChannel();
        this.next = [];
        this.channel.port1.onmessage = () => this.next.shift()?.();
    }

    prepare() {
        const gl = this.gl;
        const program = gl.createProgram();
        for (const [kind, text] of [[gl.VERTEX_SHADER, CORNERS], [gl.FRAGMENT_SHADER, PIXELS]]) {
            const shader = gl.createShader(kind);
            gl.shaderSource(shader, text);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader));
            gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
        const corner = gl.getAttribLocation(program, "corner");
        gl.enableVertexAttribArray(corner);
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
        this.place = gl.getUniformLocation(program, "place");
        this.size = gl.getUniformLocation(program, "size");
        this.enlarged = gl.getUniformLocation(program, "enlarged");
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        for (const [name, value] of [["MIN_FILTER", gl.LINEAR], ["MAG_FILTER", gl.LINEAR], ["WRAP_S", gl.CLAMP_TO_EDGE], ["WRAP_T", gl.CLAMP_TO_EDGE]]) {
            gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${name}`], value);
        }
        this.allocated = "";
    }

    /// The pixels of the monitor that the page gives to the game.
    fit() {
        const scale = (window.devicePixelRatio || 1) * SCALES[this.scale];
        const box = this.canvas.getBoundingClientRect();
        const width = Math.max(Math.round(box.width * scale), 160), height = Math.max(Math.round(box.height * scale), 100);
        if (this.canvas.width !== width) this.canvas.width = width;
        if (this.canvas.height !== height) this.canvas.height = height;
    }

    /// Text that stays where it is, with a zero at its end.
    word(text) {
        if (!this.words.has(text)) {
            const bytes = new TextEncoder().encode(text);
            const at = this.program.exports.blood_alloc(bytes.length + 1, 16) >>> 0;
            this.program.slice(at, bytes.length + 1).set([...bytes, 0]);
            this.words.set(text, at);
        }
        return this.words.get(text);
    }

    SDL_Init() { return 0; }
    SDL_Quit() {}
    SDL_SetHint() { return 1; }
    SDL_GetError() { return this.word("not in a page"); }
    SDL_GetCurrentVideoDriver() { return this.word("page"); }
    SDL_CreateWindow() {
        this.before = this.program.busy;
        this.pictures = 0;
        this.fit();
        return WINDOW;
    }
    SDL_DestroyWindow() {}
    // The option to draw on the graphics card is not there in a page, so there is no OpenGL.
    SDL_GL_SetAttribute() { return -1; }
    SDL_GL_CreateContext() { return 0; }
    SDL_GL_DeleteContext() {}
    SDL_GL_GetProcAddress() { return 0n; }
    SDL_GL_SetSwapInterval() { return -1; }
    SDL_GL_GetDrawableSize() {}
    SDL_GL_SwapWindow() {}
    SDL_CreateRenderer() { return RENDERER; }
    SDL_DestroyRenderer() {}
    SDL_CreateTexture(_renderer, _format, access, width, height) {
        // Without the second one, which SDL enlarges into, the game hands over the picture as it is.
        if (access === 2) return 0;
        this.width = width;
        this.height = height;
        return TEXTURE;
    }
    SDL_DestroyTexture() {}
    SDL_LockTexture() { return -1; }
    SDL_UnlockTexture() {}
    SDL_UpdateTexture(_texture, _area, pixels, pitch) {
        const gl = this.gl, row = pitch / 4;
        const data = this.program.slice(pixels, row * (this.height - 1) * 4 + this.width * 4);
        gl.pixelStorei(gl.UNPACK_ROW_LENGTH, row);
        const shape = `${this.width}x${this.height}`;
        if (this.allocated !== shape) {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, this.width, this.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
            this.allocated = shape;
        }
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.width, this.height, gl.RGBA, gl.UNSIGNED_BYTE, data);
        return 0;
    }
    SDL_SetTextureScaleMode() { return 0; }
    SDL_SetRenderTarget() { return -1; }
    SDL_RenderClear() {
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT);
        return 0;
    }
    SDL_RenderCopy(_renderer, _texture, _from, to) {
        const gl = this.gl, { width, height } = this.canvas;
        const [x, y, w, h] = new Int32Array(this.program.exports.memory.buffer, to >>> 0, 4);
        gl.uniform4f(this.place, x / width, y / height, w / width, h / height);
        gl.uniform2f(this.size, this.width, this.height);
        gl.uniform2f(this.enlarged, Math.max(w / this.width, 1), Math.max(h / this.height, 1));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        return 0;
    }
    SDL_RenderFlush() { return 0; }
    SDL_RenderPresent() {
        this.program.pause(() => {
            this.pictures += 1;
            this.judge();
            return this.synced ? new Promise((go) => requestAnimationFrame(go)) : this.soon();
        });
    }
    /// Draws fewer pixels from now on if the last pictures took too long, and more again when there is time for them.
    judge() {
        if (this.pictures % COUNTED) return;
        const busy = this.program.busy;
        const each = (busy - this.before) / COUNTED;
        this.before = busy;
        const more = each * (SCALES[this.scale - 1] / SCALES[this.scale]) ** 2;
        this.quick = this.scale > 0 && more < LITTLE_TIME ? this.quick + 1 : 0;
        if (each > MOST_TIME && this.scale < SCALES.length - 1) this.scale += 1;
        else if (this.quick === IN_A_ROW) { this.scale -= 1; this.quick = 0; }
    }
    SDL_RenderSetVSync(_renderer, on) { this.synced = on !== 0; return 0; }
    SDL_GetRendererOutputSize(_renderer, w, h) {
        this.fit();
        this.program.view.setInt32(w >>> 0, this.canvas.width, true);
        this.program.view.setInt32(h >>> 0, this.canvas.height, true);
        return 0;
    }

    /// The mouse counts in pixels of the picture, see `Input.place`.
    SDL_GetWindowSize(_window, w, h) { this.SDL_GetRendererOutputSize(_window, w, h); }

    soon() {
        return new Promise((go) => {
            this.next.push(go);
            this.channel.port2.postMessage(0);
        });
    }
    SDL_Delay(milliseconds) { this.program.pause(() => milliseconds < 5 ? this.soon() : new Promise((go) => setTimeout(go, milliseconds))); }
    SDL_GetPerformanceCounter() { return BigInt(Math.round(performance.now() * 1000)); }
    SDL_GetPerformanceFrequency() { return 1000000n; }
    SDL_memcpy(to, from, bytes) {
        this.program.bytes.copyWithin(Number(to), from >>> 0, (from >>> 0) + Number(bytes));
        return to;
    }

    /// What the game asked for last. The page tells it when somebody leaves the full screen in another way.
    SDL_GetWindowFlags() { return this.full ? FULLSCREEN : 0; }
    SDL_SetWindowFullscreen(_window, flags) {
        this.full = !!flags;
        if (this.full === !!document.fullscreenElement) return 0;
        const root = document.documentElement;
        if (flags) {
            root.requestFullscreen?.({ navigationUI: "hide" }).then(() => navigator.keyboard?.lock?.(["Escape", "KeyW"])).catch(() => {});
        } else if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        return 0;
    }
    SDL_GetWindowDisplayIndex() { return 0; }
    SDL_GetCurrentDisplayMode(_display, _mode) { return -1; }
    SDL_ShowSimpleMessageBox(_flags, _title, text) { this.onMessage(this.program.text(text)); return 0; }
    SDL_OpenURL() { return -1; }
}

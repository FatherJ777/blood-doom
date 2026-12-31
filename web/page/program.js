// Runs the program, whose loop never returns to the page by itself: wasm-opt has made it able to stop inside
// SDL_RenderPresent and SDL_Delay, and to go on from there once the page has had its turn.

/// Bytes for the calls that are under way when the program stops.
const STACK = 256 * 1024;

/// Reads a packed file of the page, and tells how many bytes have come in between. It is unpacked here and not by the
/// server, as not every one of them packs all kinds of files.
export async function load(url, tell) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} did not load (${response.status}).`);
    let size = 0;
    const counter = new TransformStream({
        transform(part, out) {
            size += part.length;
            tell(size);
            out.enqueue(part);
        },
    });
    return new Uint8Array(await new Response(response.body.pipeThrough(counter).pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}

export class Program {
    /// `parts` are objects with the functions that the program calls. Each gets the program as `program`.
    constructor(module, parts) {
        this.module = module;
        this.waiting = null;
        /// Milliseconds that the program itself has run, without the waits.
        this.busy = 0;
        this.imports = {};
        for (const part of parts) {
            part.program = this;
            for (const name of part.calls) this.imports[name] = (...values) => part[name](...values);
        }
    }

    get exports() { return this.instance.exports; }
    /// The memory moves when it grows, so nobody keeps these.
    get bytes() { return new Uint8Array(this.exports.memory.buffer); }
    get view() { return new DataView(this.exports.memory.buffer); }
    slice(at, length) { return new Uint8Array(this.exports.memory.buffer, at >>> 0, length); }

    /// The text up to a zero.
    text(at) {
        const bytes = this.bytes;
        let end = at >>> 0;
        while (bytes[end]) end += 1;
        return new TextDecoder().decode(bytes.subarray(at >>> 0, end));
    }

    /// A call that lasts until the promise of `start` is settled.
    pause(start) {
        const { asyncify_get_state, asyncify_stop_rewind, asyncify_start_unwind } = this.exports;
        if (asyncify_get_state() === 2) {
            asyncify_stop_rewind();
            return;
        }
        this.waiting = start();
        this.view.setInt32(this.stack, this.stack + 8, true);
        asyncify_start_unwind(this.stack);
    }

    /// Runs `WEB_play` to its end.
    async play(words) {
        this.instance = await WebAssembly.instantiate(this.module, { env: this.imports });
        const e = this.exports;
        e.__wasm_call_ctors?.();
        this.stack = e.blood_alloc(STACK, 16) >>> 0;
        this.view.setInt32(this.stack + 4, this.stack + STACK, true);
        const text = new TextEncoder().encode(words.join("\n"));
        const at = e.blood_alloc(text.length + 1, 16) >>> 0;
        this.slice(at, text.length).set(text);
        let result = e.WEB_play(at, text.length);
        while (e.asyncify_get_state() === 1) {
            e.asyncify_stop_unwind();
            await this.waiting;
            const began = performance.now();
            e.asyncify_start_rewind(this.stack);
            result = e.WEB_play(at, text.length);
            this.busy += performance.now() - began;
        }
        return result;
    }
}

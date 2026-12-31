// The part of SDL for sound. A worklet plays what the game queues, on a thread of its own.

const RATE = 44100;

export class Sound {
    calls = ["SDL_OpenAudioDevice", "SDL_PauseAudioDevice", "SDL_QueueAudio", "SDL_GetQueuedAudioSize"];

    /// The page starts by itself, and most browsers let it sound only after a click or a key.
    async prepare() {
        const Context = window.AudioContext ?? window.webkitAudioContext;
        if (!Context || this.context) return this.context?.resume();
        try {
            this.context = new Context({ sampleRate: RATE, latencyHint: "interactive" });
            this.context.resume();
            await this.context.audioWorklet.addModule(new URL("speaker.js", import.meta.url));
            this.node = new AudioWorkletNode(this.context, "speaker", { numberOfInputs: 0, outputChannelCount: [2] });
            this.node.port.onmessage = ({ data }) => { this.played = data.played; this.gaps = data.gaps; this.since = this.context.currentTime; };
            this.node.connect(this.context.destination);
        } catch (e) {
            console.warn("No sound:", e);
            this.node = null;
        }
        // A phone stops the sound of a page that was away.
        document.addEventListener("visibilitychange", () => { if (!document.hidden) this.context?.resume(); });
        for (const name of ["pointerdown", "pointerup", "keydown"]) window.addEventListener(name, () => this.wake());
    }

    /// Safari calls a context that has not been let go on "interrupted", others "suspended".
    async wake() {
        if (this.context && this.context.state !== "running") await this.context.resume();
    }

    SDL_OpenAudioDevice() {
        if (!this.node) return 0;
        this.node.port.postMessage("empty");
        this.sent = this.played = 0;
        this.since = this.context.currentTime;
        return 1;
    }
    SDL_PauseAudioDevice() {}
    SDL_QueueAudio(_device, data, length) {
        // Without a running clock it would only pile up.
        if (this.context.state !== "running") return 0;
        const pairs = this.program.slice(data, length).slice();
        this.sent += length / 4;
        this.node.port.postMessage(pairs, [pairs.buffer]);
        return 0;
    }
    /// The bytes that still wait, as far as the page knows: the worklet tells it now and then.
    SDL_GetQueuedAudioSize() {
        const since = Math.max(this.context.currentTime - this.since, 0) * RATE;
        return Math.max(Math.round(this.sent - this.played - since), 0) * 4;
    }
}

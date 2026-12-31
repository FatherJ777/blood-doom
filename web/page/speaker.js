// Plays pairs of signed 16-bit samples in the order in which they come.
registerProcessor("speaker", class extends AudioWorkletProcessor {
    constructor() {
        super();
        this.port.onmessage = ({ data }) => {
            if (data === "empty") {
                this.waiting = [];
                this.at = this.played = 0;
            } else this.waiting.push(new Int16Array(data.buffer));
        };
        this.waiting = [];
        this.at = 0;
        this.played = 0;
        this.rounds = 0;
        /// How often there was nothing to play.
        this.gaps = 0;
    }
    process(_inputs, [[left, right]]) {
        for (let i = 0; i < left.length; i++) {
            const now = this.waiting[0];
            if (!now) { this.gaps += 1; break; }
            left[i] = now[this.at] / 32768;
            (right ?? left)[i] = now[this.at + 1] / 32768;
            this.at += 2;
            this.played += 1;
            if (this.at >= now.length) {
                this.waiting.shift();
                this.at = 0;
            }
        }
        if (++this.rounds % 4 === 0) this.port.postMessage({ played: this.played, gaps: this.gaps });
        return true;
    }
});

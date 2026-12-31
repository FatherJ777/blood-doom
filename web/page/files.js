// The files of the game: what comes with the page, and what the game writes. That stays in this browser, in IndexedDB, and
// never leaves the computer.

const WEB_NAME = "blood-doom", STORE = "files";

export class Files {
    calls = ["WEB_next_file", "WEB_take_file", "WEB_keep_file", "WEB_drop_file", "WEB_log", "WEB_fail"];

    constructor(onFail) {
        this.onFail = onFail;
        /// Those that the game has not taken yet, as pairs of a name and its bytes.
        this.waiting = [];
        /// The last writing, so that the page can wait for it.
        this.written = Promise.resolve();
    }

    /// Without a store, as in some private windows, everything still works until the page is closed.
    async open() {
        this.store = await new Promise((go) => {
            try {
                const asked = indexedDB.open(WEB_NAME, 1);
                asked.onupgradeneeded = () => asked.result.createObjectStore(STORE);
                asked.onsuccess = () => go(asked.result);
                asked.onerror = asked.onblocked = () => go(null);
            } catch { go(null); }
        });
    }
    ask(mode, act) {
        if (!this.store) return Promise.resolve(undefined);
        return new Promise((go) => {
            const work = this.store.transaction(STORE, mode);
            const asked = act(work.objectStore(STORE));
            work.oncomplete = () => go(asked.result);
            work.onerror = work.onabort = () => { console.warn("Not kept:", work.error); go(undefined); };
        });
    }
    names() { return this.ask("readonly", (store) => store.getAllKeys()).then((names) => names ?? []); }
    read(name) { return this.ask("readonly", (store) => store.get(name)); }
    keep(name, data) { return this.written = this.ask("readwrite", (store) => store.put(data, name)); }
    drop(name) { return this.written = this.ask("readwrite", (store) => store.delete(name)); }

    give(name, data) { this.waiting.push([name, data]); }

    WEB_next_file(at, length) {
        const [name, data] = this.waiting[0] ?? [];
        if (!name) return -1;
        const bytes = new TextEncoder().encode(name).subarray(0, length - 1);
        this.program.slice(at, bytes.length).set(bytes);
        return data.length;
    }
    WEB_take_file(at, length) { this.program.slice(at, length).set(this.waiting.shift()[1]); }
    WEB_keep_file(name, nameLength, data, length) { this.keep(this.word(name, nameLength), this.program.slice(data, length).slice()); }
    WEB_drop_file(name, length) { this.drop(this.word(name, length)); }
    WEB_log(at, length) { console.log(this.word(at, length)); }
    WEB_fail(at, length) { this.failure = this.word(at, length); this.onFail(this.failure); }
    word(at, length) { return new TextDecoder().decode(this.program.slice(at, length).slice()); }
}

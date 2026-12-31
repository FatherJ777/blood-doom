// The start files that a player double-clicks, such as "Play Doom.exe". Each starts the program GAME in the folder
// "game" beside it, without a command window. What is dropped on it, or written after it, goes on to the game.
//
// Without that it reads "game\start\NAME.txt", where NAME is its own name without ".exe", if there is such a file. It
// holds options for the game, on one line in UTF-8, in which {wads} is the folder "wads" beside the start file. So a copy
// of "Play Doom.exe" with another name and such a file starts another game.
//
// OPTION is one more option for the game, or empty. It comes last, after what is dropped.
#define UNICODE
typedef unsigned short wchar;
typedef unsigned long DWORD;
typedef void *HANDLE;
#define API __declspec(dllimport)
typedef struct {
    DWORD size; wchar *reserved, *desktop, *title; DWORD x, y, width, height, columns, rows, fill, flags;
    unsigned short show, reserved_size; void *reserved_2; HANDLE in, out, err;
} STARTUPINFOW;
typedef struct { HANDLE process, thread; DWORD process_id, thread_id; } PROCESS_INFORMATION;
API DWORD GetModuleFileNameW(HANDLE, wchar *, DWORD);
API wchar *GetCommandLineW(void);
API int CreateProcessW(const wchar *, wchar *, void *, void *, int, DWORD, void *, const wchar *, STARTUPINFOW *, PROCESS_INFORMATION *);
API HANDLE CreateFileW(const wchar *, DWORD, DWORD, void *, DWORD, DWORD, HANDLE);
API int ReadFile(HANDLE, void *, DWORD, DWORD *, void *);
API int MultiByteToWideChar(unsigned, DWORD, const char *, int, wchar *, int);
API int CloseHandle(HANDLE);
API DWORD GetLastError(void);
API __declspec(noreturn) void ExitProcess(unsigned);
API int MessageBoxW(HANDLE, const wchar *, const wchar *, unsigned);
API int AllowSetForegroundWindow(DWORD);

#define MOST 32768
// They are static, since a program without Microsoft's start code has no large stack.
static wchar self[MOST], folder[MOST], program[MOST], path[MOST], line[MOST], extra[MOST];
static char bytes[8192];

static __declspec(noreturn) void stop(const wchar *text) {
    MessageBoxW(0, text, L"Blood Doom", 0x10); // MB_ICONERROR
    ExitProcess(1);
}

// Adds a text at the end of another, which has `*length` letters.
static void add(wchar *to, int *length, const wchar *text) {
    while (*text) {
        if (*length >= MOST - 1) stop(L"The names of the files are too long.");
        to[(*length)++] = *text++;
    }
    to[*length] = 0;
}

// What follows the name of the program on the command line.
static const wchar *arguments(void) {
    const wchar *at = GetCommandLineW();
    int quoted = 0;
    for (; *at && (quoted || (*at != ' ' && *at != '\t')); at++) if (*at == '"') quoted = !quoted;
    while (*at == ' ' || *at == '\t') at++;
    return at;
}

// Reads the options of this start file into `extra`.
static void read_options(const wchar *name) {
    int length = 0;
    add(path, &length, folder); add(path, &length, L"\\game\\start\\"); add(path, &length, name); add(path, &length, L".txt");
    HANDLE file = CreateFileW(path, 0x80000000, 1, 0, 3, 0, 0);
    if (file == (HANDLE)-1) return;
    DWORD size = 0;
    int read = ReadFile(file, bytes, sizeof bytes, &size, 0);
    CloseHandle(file);
    if (!read || size == 0) return;
    // Notepad may put a mark at the start.
    int skip = size >= 3 && bytes[0] == '\xEF' && bytes[1] == '\xBB' && bytes[2] == '\xBF' ? 3 : 0;
    extra[MultiByteToWideChar(65001, 0, bytes + skip, (int)size - skip, extra, MOST - 1)] = 0;
    for (wchar *at = extra; *at; at++) if (*at == '\r' || *at == '\n' || *at == '\t') *at = ' ';
}

void WinMainCRTStartup(void) {
    DWORD length = GetModuleFileNameW(0, self, MOST);
    if (length == 0 || length >= MOST) stop(L"Move the folder of Blood Doom to a place with a shorter name.");
    int slash = (int)length;
    while (slash > 0 && self[slash] != '\\') slash--;
    self[slash] = 0;
    int dot = (int)length;
    while (dot > slash + 1 && self[dot] != '.') dot--;
    if (dot > slash + 1) self[dot] = 0;

    int size = 0;
    add(folder, &size, self);
    int program_size = 0;
    add(program, &program_size, folder); add(program, &program_size, L"\\game\\" GAME);
    int line_size = 0;
    add(line, &line_size, L"\""); add(line, &line_size, program); add(line, &line_size, L"\" ");
    const wchar *given = arguments();
    if (*given) add(line, &line_size, given);
    else {
        read_options(self + slash + 1);
        for (const wchar *at = extra; *at; at++) {
            if (at[0] == '{' && at[1] == 'w' && at[2] == 'a' && at[3] == 'd' && at[4] == 's' && at[5] == '}') {
                add(line, &line_size, folder); add(line, &line_size, L"\\wads");
                at += 5;
            } else {
                wchar letter[2] = {*at, 0};
                add(line, &line_size, letter);
            }
        }
    }

    add(line, &line_size, L" " OPTION);

    add(folder, &size, L"\\game");
    static STARTUPINFOW how;
    static PROCESS_INFORMATION made;
    how.size = sizeof how;
    if (!CreateProcessW(program, line, 0, 0, 0, 0, 0, folder, &how, &made)) {
        DWORD error = GetLastError();
        if (error == 2 || error == 3 || error == 267) stop(L"The folder \"game\" with " GAME L" is not beside this file.\n\nUnzip the whole download first, and keep its files together.");
        stop(L"Windows did not start " GAME L" in the folder \"game\". A virus scanner may have blocked it.");
    }
    // The window of the game may come to the front.
    AllowSetForegroundWindow(made.process_id);
    ExitProcess(0);
}

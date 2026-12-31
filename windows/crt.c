// The little that a program needs before main on Windows: it stands in for Microsoft's msvcrt.lib, whose job here is
// only to set up thread-local storage, the arguments and the stack probe. Everything else comes from the
// system's own ucrtbase.dll.
typedef unsigned long DWORD;
int _fltused = 0x9875;

unsigned int _tls_index = 0;
#pragma section(".tls", long, read, write)
#pragma section(".tls$ZZZ", long, read, write)
#pragma section(".CRT$XLA", long, read)
#pragma section(".CRT$XLZ", long, read)
__declspec(allocate(".tls")) char _tls_start = 0;
__declspec(allocate(".tls$ZZZ")) char _tls_end = 0;
typedef void (*callback)(void *, DWORD, void *);
__declspec(allocate(".CRT$XLA")) callback __xl_a = 0;
__declspec(allocate(".CRT$XLZ")) callback __xl_z = 0;
#pragma section(".rdata$T", long, read)
typedef struct { void *start, *end, *index, *callbacks; DWORD zero, flags; } tls_directory;
__declspec(allocate(".rdata$T")) const tls_directory _tls_used = {&_tls_start, &_tls_end, &_tls_index, &__xl_a + 1, 0, 0};

__asm__(
    ".globl __chkstk\n__chkstk:\n"
    "  pushq %rcx\n  pushq %rax\n  cmpq $0x1000, %rax\n  leaq 24(%rsp), %rcx\n  jb 2f\n"
    "1: subq $0x1000, %rcx\n  testq %rcx, (%rcx)\n  subq $0x1000, %rax\n  cmpq $0x1000, %rax\n  ja 1b\n"
    "2: subq %rax, %rcx\n  testq %rcx, (%rcx)\n  popq %rax\n  popq %rcx\n  retq\n");

extern int main(int, char **, char **);
extern void _set_app_type(int);
extern int _configure_narrow_argv(int);
extern int _initialize_narrow_environment(void);
extern int *__p___argc(void);
extern char ***__p___argv(void);
extern char ***__p__environ(void);
extern __declspec(noreturn) void exit(int);

typedef void (*initializer)(void);
#pragma section(".CRT$XCA", long, read)
#pragma section(".CRT$XCZ", long, read)
__declspec(allocate(".CRT$XCA")) initializer __xc_a = 0;
__declspec(allocate(".CRT$XCZ")) initializer __xc_z = 0;

__declspec(dllimport) void *GetStdHandle(DWORD);
__declspec(dllimport) int SetStdHandle(DWORD, void *);
__declspec(dllimport) void *CreateFileW(const unsigned short *, DWORD, DWORD, void *, DWORD, DWORD, void *);

// A program with a window of its own starts without a place to print to, unless whoever starts it gives one. Then what
// it prints goes nowhere.
static void open_streams(void) {
    static const unsigned short nowhere[] = {'N', 'U', 'L', 0};
    for (DWORD name = (DWORD)-10; name >= (DWORD)-12; name--) {
        void *now = GetStdHandle(name);
        if (now != 0 && now != (void *)-1) continue;
        // GENERIC_READ | GENERIC_WRITE, shared for both, OPEN_EXISTING
        SetStdHandle(name, CreateFileW(nowhere, 0xC0000000, 3, 0, 3, 0, 0));
    }
}

// 1 is a console program, 2 one with windows.
static __declspec(noreturn) void start(int type) {
    _set_app_type(type);
    if (_configure_narrow_argv(1) != 0 || _initialize_narrow_environment() != 0) exit(255);
    for (initializer *f = &__xc_a + 1; f < &__xc_z; f++) if (*f) (*f)();
    exit(main(*__p___argc(), *__p___argv(), *__p__environ()));
}

void mainCRTStartup(void) { start(1); }
void WinMainCRTStartup(void) {
    open_streams();
    start(2);
}

#pragma comment(linker, "/include:_tls_used")

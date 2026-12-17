/* eslint-disable react-hooks/set-state-in-effect */
"use client";

// ==============================  IMPORTS ==============================
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { VT323, Pixelify_Sans } from "next/font/google";

// ==============================  FONTS ==============================
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

// ==============================  INTERFACES ==============================
interface TerminalLine {
    id: number;
    text: string;
    isCommand?: boolean;
}

interface NoteItem {
    name: string;
    content: string;
}

interface NoteHistoryEntry {
    notes: NoteItem[];
    lineIds: number[];
}

interface PersistedTerminalState {
    lines: TerminalLine[];
    username: string | null;
    password: boolean;
    isLoggedIn: boolean;
    notes: NoteItem[];
    noteHistory: NoteHistoryEntry[];
}

interface TerminalProps {
    theme?: "light" | "dark";
    onSetTheme?: (theme: "light" | "dark") => void;
    onExit?: () => void;
    onOpenApp?: (appName: string) => void;
}

// ==============================  CONSTANTS ==============================
const STORAGE_KEY = "tanlifetab_termix_state_v1";

const INITIAL_LINES: TerminalLine[] = [
    { id: 1, text: "Initialising TERMIX OS v1.0..." },
    { id: 2, text: "Please create a default user account to begin." },
];

// ==============================  TERMINAL COMPONENT ==============================
export default function Terminal({
    theme = "light",
    onSetTheme,
    onExit,
    onOpenApp,
}: TerminalProps) {
    const router = useRouter();

    // ------------------------------- session & note state ------------------------------
    const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
    const [input, setInput] = useState("");
    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [notes, setNotes] = useState<NoteItem[]>([]);
    const [noteHistory, setNoteHistory] = useState<NoteHistoryEntry[]>([]);
    const [hasHydrated, setHasHydrated] = useState(false);

    // ------------------------------- refs ------------------------------
    const scrollRef = useRef<HTMLDivElement>(null);
    const nextLineId = useRef(3);

    // ------------------------------- storage helpers ------------------------------
    const writeToStorage = (payload: PersistedTerminalState) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        } catch {
            // Ignore storage quota or private-mode errors
        }
    };

    const clearStorage = () => {
        try {
            window.localStorage.removeItem(STORAGE_KEY);
        } catch {
            // Ignore storage errors
        }
    };

    // ------------------------------- hydration & persistence effects ------------------------------
    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as Partial<PersistedTerminalState>;
                if (Array.isArray(parsed.lines) && parsed.lines.length > 0) {
                    setLines(parsed.lines);
                    const maxId = parsed.lines.reduce(
                        (acc, item) => (item.id > acc ? item.id : acc),
                        2
                    );
                    nextLineId.current = maxId + 1;
                }
                if (typeof parsed.username === "string" || parsed.username === null) {
                    setUsername(parsed.username);
                }
                if (typeof parsed.password === "boolean") {
                    setPassword(parsed.password);
                }
                if (typeof parsed.isLoggedIn === "boolean") {
                    setIsLoggedIn(parsed.isLoggedIn);
                }
                if (Array.isArray(parsed.notes)) {
                    setNotes(parsed.notes);
                }
                if (Array.isArray(parsed.noteHistory)) {
                    setNoteHistory(parsed.noteHistory);
                }
            }
        } catch {
            // Fall back to default state on malformed JSON
        } finally {
            setHasHydrated(true);
        }
    }, []);

    useEffect(() => {
        if (!hasHydrated) return;
        writeToStorage({
            lines,
            username,
            password,
            isLoggedIn,
            notes,
            noteHistory,
        });
    }, [hasHydrated, lines, username, password, isLoggedIn, notes, noteHistory]);

    // ------------------------------- auto-scroll effect ------------------------------
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines]);

    // ------------------------------- command & input handler ------------------------------
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== "Enter") return;

        const currentInput = input.trim();
        const isPasswordEntry = Boolean(username) && !isLoggedIn;

        const newCommandLine: TerminalLine = {
            id: nextLineId.current++,
            text: isPasswordEntry ? "*".repeat(currentInput.length) : currentInput,
            isCommand: true,
        };

        let responseText = "";
        let notesBeforeChange: NoteHistoryEntry["notes"] | null = null;

        // ------------------------------- login phase ------------------------------
        if (!isLoggedIn) {
            if (!username) {
                setUsername(currentInput);
                responseText = `Username set. Enter password for ${currentInput}:`;
            } else if (!password) {
                setPassword(true);
                responseText = "Password accepted. Welcome to TanOS!";
                setIsLoggedIn(true);
            }
        }
        // ------------------------------- command phase ------------------------------
        else {
            if (currentInput === "/help") {
                const rawCommands =
                    "cmds: /help || /theme || /date || /note || /note:create [title] | [content] || /note:open [title] || /note:delete [title] || /game || /chat || /open~[AppName] || /open~/[Page] || -undo || -rename || .clear || .save || .reset || whoami || .system || .exit";
                const formattedList = rawCommands.replace(/\|\|/g, "<br>");
                responseText = `<div class="text-sm text-green-400 leading-relaxed">${formattedList}</div>`;
            } else if (currentInput === ".clear") {
                setLines([]);
                setInput("");
                return;
            } else if (currentInput === "/theme") {
                responseText = `Current theme: ${theme}. Usage: /theme_dark, /theme_light.`;
            } else if (currentInput === "/theme_dark") {
                responseText = "Dark theme activated.";
                onSetTheme?.("dark");
            } else if (currentInput === "/theme_light") {
                responseText = "Light theme activated.";
                onSetTheme?.("light");
            } else if (currentInput === "whoami") {
                responseText = username ?? "guest";
            } else if (currentInput === "/date") {
                responseText = new Date().toString();
            } else if (currentInput === "-undo") {
                if (noteHistory.length === 0) {
                    responseText = "Nothing to undo.";
                } else {
                    const previousChange = noteHistory[noteHistory.length - 1];
                    setNotes(previousChange.notes);
                    setNoteHistory((previous) => previous.slice(0, -1));
                    setLines((previous) =>
                        previous.filter((line) => !previousChange.lineIds.includes(line.id))
                    );
                    responseText = "Last note change undone.";
                }
            }
            // ------------------------------- note commands ------------------------------
            else if (currentInput === "/note") {
                if (notes.length === 0) {
                    responseText = "No notes found. Use /note:create <title> | <content>";
                } else {
                    const styledNotes = notes
                        .map(
                            (n, index) =>
                                `<div class="border-l-2 border-green-500">
                  <span class="text-yellow-300 font-bold text-sm -ml-20">${index + 1}. ${n.name}</span>
                  <p class="text-green-400 text-sm text-left ml-2 -mt-1">${n.content}</p>
                </div>`
                        )
                        .join("\n");

                    responseText = `<div class="bg-green-900/20 p-2 rounded border border-green-700 h-auto w-95 mx-auto flex flex-col gap-4 overflow-y-auto scrollbar-none">
            <h3 class="text-center font-bold text-blue-400 text-shadow-2xl shadow-amber-600 border-b border-blue-600 w-80 mx-auto"> Your Notes </h3>
            ${styledNotes}
          </div>`;
                }
            } else if (currentInput.startsWith("/note:open")) {
                const titleToOpen = currentInput.replace("/note:open", "").trim();

                if (!titleToOpen) {
                    responseText = "Usage: /note:open <title>";
                } else {
                    const foundNote = notes.find((n) => n.name === titleToOpen);
                    responseText = !foundNote
                        ? `Note "${titleToOpen}" not found.`
                        : `${foundNote.name}\n${foundNote.content}`;
                }
            } else if (currentInput.startsWith("/note:delete")) {
                const titleToDelete = currentInput.replace("/note:delete", "").trim();

                if (!titleToDelete) {
                    responseText = "Usage: /note:delete <title>";
                } else {
                    const newNotes = notes.filter((n) => n.name !== titleToDelete);
                    if (newNotes.length === notes.length) {
                        responseText = `Note "${titleToDelete}" not found.`;
                    } else {
                        notesBeforeChange = notes;
                        setNotes(newNotes);
                        responseText = `Note "${titleToDelete}" deleted.`;
                    }
                }
            } else if (currentInput.startsWith("/note:create")) {
                const payload = currentInput.substring(12).trim();
                const separatorIndex = payload.indexOf("|");

                if (separatorIndex === -1) {
                    responseText = "Usage: /note:create <title> | <content>";
                } else {
                    const noteName = payload.substring(0, separatorIndex).trim();
                    const noteContent = payload.substring(separatorIndex + 1).trim();

                    if (!noteName) {
                        responseText = "Title cannot be empty.";
                    } else {
                        notesBeforeChange = notes;
                        setNotes((prev) => [...prev, { name: noteName, content: noteContent }]);
                        responseText = `Note "${noteName}" created.`;
                    }
                }
            }
            // ------------------------------- app & page navigation ------------------------------
            else if (currentInput === "/game") {
                responseText = "No games available ):";
            } else if (currentInput === "/chat") {
                responseText = "Initilising chat...";
            } else if (currentInput.startsWith("/open~/")) {
                const pathName = currentInput.replace("/open~/", "").trim();
                const knownPages: Record<string, string> = {
                    CoverPage: "/",
                    Home: "/Home",
                    About: "/About",
                    Projects: "/Projects",
                    Guestbook: "/Guestbook",
                    Contact: "/Contact",
                };
                const destination = knownPages[pathName];

                if (destination) {
                    router.push(destination);
                    responseText = `Navigating ${pathName} Page...`;
                } else {
                    responseText = `Page "${pathName}" not found.`;
                }
            } else if (currentInput.startsWith("/open~")) {
                const appName = currentInput.replace("/open~", "").trim();
                const knownApps = ["FunStuff", "SecretFolder", "AboutTanOs", "Terminal"];

                if (knownApps.includes(appName)) {
                    onOpenApp?.(appName);
                    responseText = `Launching ${appName === "AboutTanOs"
                        ? "About TanOs"
                        : appName === "FunStuff"
                            ? "Fun Stuff"
                            : appName === "SecretFolder"
                                ? "Secret Folder"
                                : "Terminal"
                        }...`;
                } else {
                    responseText = `Application "${appName}" not found.`;
                }
            }
            // ------------------------------- system commands ------------------------------
            else if (currentInput === ".save") {
                const nextLines = [...lines, newCommandLine, { id: nextLineId.current++, text: "System state saved to local storage." }];
                writeToStorage({
                    lines: nextLines,
                    username,
                    password,
                    isLoggedIn,
                    notes,
                    noteHistory,
                });
                setLines(nextLines);
                setInput("");
                return;
            } else if (currentInput === ".system") {
                responseText = "System initilising...";
            } else if (currentInput === ".restart") {
                setLines([]);
                setInput("");
                return;
            } else if (currentInput === ".reset") {
                clearStorage();
                nextLineId.current = 3;
                setLines(INITIAL_LINES);
                setInput("");
                setUsername(null);
                setPassword(false);
                setIsLoggedIn(false);
                setNotes([]);
                setNoteHistory([]);
                return;
            } else if (currentInput === ".exit") {
                setLines([]);
                setInput("");
                onExit?.();
                return;
            } else if (currentInput === ".close") {
                onExit?.();
            } else {
                responseText = `Command not found: ${currentInput}`;
            }
        }

        const newResponseLine: TerminalLine = {
            id: nextLineId.current++,
            text: responseText,
        };

        if (notesBeforeChange !== null) {
            const previousNotes = notesBeforeChange;
            setNoteHistory((previous) => [
                ...previous,
                {
                    notes: previousNotes,
                    lineIds: [newCommandLine.id, newResponseLine.id],
                },
            ]);
        }

        setLines((prev) => [...prev, newCommandLine, newResponseLine]);
        setInput("");
    };

    const promptText = isLoggedIn
        ? `${username}@tanOs:~$`
        : (username || "user") + ":";



    // ------------------------------- render ------------------------------
    return (
        <>
            {/* ==============================  TERMINAL WINDOW CONTAINER ============================== */}

            <div
                className={`flex flex-col h-120 w-150 bg-black text-green-400 p-4 overflow-hidden border-2 border-green-800 rounded-sm ${vt323.className}`}
            >
                {/* ------------------------------- terminal output history ------------------------------ */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto space-y-1 text-sm scrollbar-none"
                >
                    {lines.map((line) => (
                        <div key={line.id}>
                            {line.isCommand ? (
                                <span className="text-blue-400 flex gap-1">
                                    <p className="text-yellow-300"> ${username}@tanOs:~$</p>
                                    {line.text}
                                </span>
                            ) : (
                                <span
                                    className="whitespace-pre-wrap break-word"
                                    dangerouslySetInnerHTML={{ __html: line.text }}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* ------------------------------- command input bar ------------------------------ */}
                <div className="flex items-center gap-2 mt-2 border-t border-green-800 pt-2">
                    <span className="text-yellow-400">{promptText}</span>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className={`bg-transparent border-none outline-none text-green-400 flex-1 text-base ${pixelify.className}`}
                        autoFocus
                    />
                </div>
            </div>

        </>
    );
}

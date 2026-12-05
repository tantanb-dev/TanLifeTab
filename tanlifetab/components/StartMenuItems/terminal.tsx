'use client';

/* --------------------------------- Imports -------------------------------- */
import { useState, useEffect, useRef } from "react";
import { VT323, Pixelify_Sans } from "next/font/google";

/* ------------------------------- Fonts -------------------------------- */
const vt323 = VT323({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

/* ------------------------------- Interfaces ------------------------------- */
interface TerminalLine {
    id: number;
    text: string;
    isCommand?: boolean;
}

interface NoteHistoryEntry {
    notes: { name: string, content: string }[];
    lineIds: number[];
}


interface TerminalProps {
    theme?: 'light' | 'dark';
    onSetTheme?: (theme: 'light' | 'dark') => void;
    onExit?: () => void;
}

/* ---------------------------------- Component ------------------------------- */
export default function Terminal({ theme = 'light', onSetTheme, onExit }: TerminalProps) {
    /* ---------------------------------- State --------------------------------- */
    const [lines, setLines] = useState<TerminalLine[]>([
        { id: 1, text: "Initialising TERMIX OS v1.0..." },
        { id: 2, text: "Please create a default user account to begin." },
    ]);
    const [input, setInput] = useState("");
    const [username, setUsername] = useState<string | null>(null);
    const [password, setPassword] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [notes, setNotes] = useState<{ name: string, content: string }[]>([]);
    const [noteHistory, setNoteHistory] = useState<NoteHistoryEntry[]>([]);


    const scrollRef = useRef<HTMLDivElement>(null);
    const nextLineId = useRef(3);

    /* ------------------------------- Auto-Scroll ------------------------------- */
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines]);

    /* --------------------------------- Handlers --------------------------------- */
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            const currentInput = input.trim();
            // Mask password input
            const isPasswordEntry = Boolean(username) && !isLoggedIn;

            const newCommandLine: TerminalLine = {
                id: nextLineId.current++,
                text: isPasswordEntry ? "*".repeat(currentInput.length) : currentInput,
                isCommand: true,
            };

            let responseText = "";
            let notesBeforeChange: NoteHistoryEntry["notes"] | null = null;

            /* ------------------------------- Login Phase ------------------------------- */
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
            /* ------------------------------- Command Phase ------------------------------- */
            else {
                if (currentInput === "/help") {
                    // Replace || with new lines to create a list
                    const rawCommands = "cmds: /help || /theme || /date || /note || /note:create [title] | [content] || /note:open [title] || /note:delete [title] || -undo || -rename || .clear || .save || .reset || whoami || .system || .exit";
                    const formattedList = rawCommands.replace(/\|\|/g, "<br>");

                    // Wrap it in a div that forces text to wrap within the terminal width
                    responseText = `<div class="text-sm text-green-400 leading-relaxed">${formattedList}</div>`;
                }
                else if (currentInput === ".clear") {
                    setLines([]);
                    setInput("");
                    return;
                }
                else if (currentInput === "/theme") {
                    responseText = `Current theme: ${theme}`;
                }
                else if (currentInput === "/theme_dark") {
                    responseText = "Dark theme activated.";
                    onSetTheme?.('dark');
                }
                else if (currentInput === "/theme_light") {
                    responseText = "Light theme activated.";
                    onSetTheme?.('light');
                }
                else if (currentInput === "whoami") {
                    responseText = username ?? "guest";
                }
                else if (currentInput === "/date") {
                    responseText = new Date().toString();
                }
                else if (currentInput === "-undo") {
                    if (noteHistory.length === 0) {
                        responseText = "Nothing to undo.";
                    } else {
                        const previousChange = noteHistory[noteHistory.length - 1];
                        setNotes(previousChange.notes);
                        setNoteHistory((previous) => previous.slice(0, -1));
                        setLines((previous) => previous.filter(
                            (line) => !previousChange.lineIds.includes(line.id)
                        ));
                        responseText = "Last note change undone.";
                    }
                }
                /* ============================== Note Commands ============================= */
                /* ------------------------------- All Notes ------------------------------ */
                else if (currentInput === "/note") {
                    if (notes.length === 0) {
                        responseText = "No notes found. Use /note:create <title> | <content>";
                    } else {
                        // We wrap the result in a <div> so we can apply Tailwind styles
                        const styledNotes = notes.map((n, index) =>
                            `<div class="border-l-2 border-green-500">
                <span class="text-yellow-300 font-bold text-sm -ml-20">${index + 1}. ${n.name}</span>
                <p class="text-green-400 text-sm text-left ml-2 -mt-1">${n.content}</p>
            </div>`
                        ).join("\n");

                        responseText = `<div class="bg-green-900/20 p-2 rounded border border-green-700 h-auto w-95 mx-auto flex flex-col gap-4 overflow-y-auto scrollbar-none">
                        <h3 class="text-center font-bold text-blue-400 text-shadow-2xl shadow-amber-600 border-b border-blue-600 w-80 mx-auto"> Your Notes </h3>
                        ${styledNotes}
                        </div>
                        `;
                    }
                    /* ------------------------------ Open Note ------------------------------ */
                } else if (currentInput.startsWith("/note:open")) {
                    // Extract title from "/note:open Title"
                    const titleToOpen = currentInput.replace("/note:open", "").trim();

                    if (!titleToOpen) {
                        responseText = "Usage: /note:open <title>";
                    } else {
                        const foundNote = notes.find(n => n.name === titleToOpen);
                        if (!foundNote) {
                            responseText = `Note "${titleToOpen}" not found.`;
                        } else {
                            responseText = `${foundNote.name}\n${foundNote.content}`;
                        }
                    }
                    /* ------------------------------ Delete Note ----------------------------- */
                } else if (currentInput.startsWith("/note:delete")) {
                    // Extract title from "/note:delete Title"
                    const titleToDelete = currentInput.replace("/note:delete", "").trim();

                    if (!titleToDelete) {
                        responseText = "Usage: /note:delete <title>";
                    } else {
                        const newNotes = notes.filter(n => n.name !== titleToDelete);
                        if (newNotes.length === notes.length) {
                            responseText = `Note "${titleToDelete}" not found.`;
                        } else {
                            notesBeforeChange = notes;
                            setNotes(newNotes);
                            responseText = `Note "${titleToDelete}" deleted.`;
                        }
                    }
                    /* ------------------------------- Create Note ------------------------------ */
                } else if (currentInput.startsWith("/note:create")) {
                    const payload = currentInput.substring(12).trim(); // Remove "/note:create"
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
                            setNotes(prev => [...prev, { name: noteName, content: noteContent }]);
                            responseText = `Note "${noteName}" created.`;
                        }
                    }
                }
                /* ------------------------------- System Commands ------------------------------- */
                else if (currentInput === ".save") {
                    responseText = "System state saved to local storage.";
                }
                else if (currentInput === ".system") {
                    responseText = "System initilising...";
                }
                else if (currentInput === ".restart") {
                    responseText = "System restarted...";
                    setLines([]);
                    setInput("");
                    return;
                }
                else if (currentInput === ".reset") {
                    setLines([
                        { id: 1, text: "Initialising TERMIX OS v1.0..." },
                        { id: 2, text: "Please create a default user account to begin." },
                    ]);

                    setInput("");
                    setUsername(null);
                    setPassword(false);
                    setIsLoggedIn(false);
                    setNotes([]);
                    return;
                }
                else if (currentInput === ".exit") {
                    responseText = "Exiting Terminal...";
                    setLines([]);
                    setInput("");
                    onExit?.();
                    return;
                }
                else if (currentInput === ".close") {
                    onExit?.();
                }
                else {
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
        }
    };

    const promptText = isLoggedIn
        ? `${username}@tanOs:~$`
        : (username || "user") + ":";

    return (
        <div className={`flex flex-col h-120 w-150 bg-black text-green-400 p-4 overflow-hidden border-2 border-green-800 rounded-sm ${vt323.className}`}>
            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 text-sm scrollbar-none">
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
    );
}
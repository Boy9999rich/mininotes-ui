import { useEffect, useState } from "react";
import { getNotes } from "@/features/note/api/noteApi";
import type { Note } from "@/features/note/api/noteApi";


export const NotesPage = () => {
    const [notes, setNotes] = useState<Note[]>([]);

    useEffect(() => {
        getNotes().then(setNotes);
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <h1>MiniNotes</h1>

            {notes.map(note => (
                <div key={note.id} style={{ border: "1px solid gray", marginBottom: 10 }}>
                    <h3>{note.title}</h3>
                    <p>{note.content}</p>
                </div>
            ))}
        </div>
    );
};

"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";


// interface TiptapEditorProps {
//   setEditorText: (text: string) => void
// }


export default function TiptapEditor({ setEditorText2 }) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                history: true,
            }),
        ],
        content: "",
        immediatelyRender: false, // IMPORTANT for Next.js SSR
        onUpdate: ({ editor }) => {
            if (editor) {
                setEditorText2(editor.getText())
            }

        },
    });

    if (!editor) return null;

    return (
        <div className="w-[600px] bg-white p-4 shadow rounded">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-2 pb-2 mb-4">

                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("bold") ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    B
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("italic") ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    I
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("underline") ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    U
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("strike") ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    S
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("heading", { level: 1 }) ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    H1
                </button>

                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`px-3 py-1 rounded border 
            ${editor.isActive("heading", { level: 2 }) ? "bg-blue-600 text-white" : "bg-white"}`}
                >
                    H2
                </button>

                {/* <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-3 py-1 rounded border 
            ${editor.isActive("bulletList") ? "bg-blue-600 text-white" : "bg-white"}`}
        >
          • List
        </button> */}

                {/* <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-3 py-1 rounded border 
            ${editor.isActive("orderedList") ? "bg-blue-600 text-white" : "bg-white"}`}
        >
          1. List
        </button> */}

                <button
                    onClick={() => editor.chain().focus().undo().run()}
                    className="px-3 py-1 rounded border"
                >
                    Undo
                </button>

                <button
                    onClick={() => editor.chain().focus().redo().run()}
                    className="px-3 py-1 rounded border"
                >
                    Redo
                </button>
            </div>

            {/* Editor */}
            {editor ? <EditorContent editor={editor} className="prose max-w-none border-2 border-gray-200 py-4 focus:outline-none focus:ring-0" /> : null}
        </div>
    );
}

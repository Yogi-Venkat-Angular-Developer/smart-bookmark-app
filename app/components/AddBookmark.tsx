"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AddBookmark({ user, onBookmarkAdded }: any) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const addBookmark = async () => {
    if (!title || !url) {
      alert("Enter title and URL");
      return;
    }

    const { data, error } = await supabase
      .from("bookmarks")
      .insert([
        {
          title,
          url,
          user_id: user.id,
        },
      ])
      .select();

    if (data) {
      onBookmarkAdded(data[0]); // instantly update UI
    }

    setTitle("");
    setUrl("");
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-3 text-gray-700">
        Add New Bookmark
      </h2>

      <div className="flex flex-col md:flex-row gap-3">
        <input
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none text-black font-bold"
          placeholder="Bookmark title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none  text-black font-bold"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={addBookmark}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}

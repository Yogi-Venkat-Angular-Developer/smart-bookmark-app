"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function BookmarkList({ user, newBookmark }: any) {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  useEffect(() => {
    if (newBookmark) {
      setBookmarks((prev) => [newBookmark, ...prev]);
    }
  }, [newBookmark]);

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setBookmarks(data || []);
  };

  const deleteBookmark = async (id: string) => {
    await supabase.from("bookmarks").delete().eq("id", id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="space-y-4">
      {bookmarks.map((b) => (
        <div
          key={b.id}
          className="bg-gray-50 border rounded-xl p-4 flex justify-between items-center hover:shadow-md transition"
        >
          <div>
            <p className="font-semibold text-gray-800">{b.title}</p>

            <a
              href={b.url}
              target="_blank"
              className="text-blue-600 text-sm hover:underline break-all"
            >
              {b.url}
            </a>
          </div>

          <button
            onClick={() => deleteBookmark(b.id)}
            className="bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

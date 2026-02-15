"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";
import AddBookmark from "../components/AddBookmark";
import BookmarkList from "../components/BookmarkList";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [newBookmark, setNewBookmark] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.push("/login");
      } else {
        setUser(data.session.user);
      }
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (!user) return <p className="p-6 text-center">Loading dashboard...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">🔖 My Bookmarks</h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>

        <AddBookmark user={user} onBookmarkAdded={setNewBookmark} />
        <BookmarkList user={user} newBookmark={newBookmark} />
      </div>
    </div>
  );
}

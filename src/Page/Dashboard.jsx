import React, { useEffect, useState } from "react";
import { auth } from "../Data/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <p className="text-white text-lg animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center transform transition duration-500 hover:scale-105">

        <img
          src={user.photoURL}
          alt="profile"
          className="w-24 h-24 rounded-full mx-auto border-4 border-indigo-500 shadow-lg"
        />

        <h1 className="text-2xl font-bold mt-4 text-gray-800">
          Welcome, {user.displayName}
        </h1>

        <p className="text-gray-500 mt-1">{user.email}</p>

        <div className="mt-6 border-t pt-6">
          <button
            onClick={() => signOut(auth)}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold tracking-wide hover:bg-gray-900 transition transform hover:scale-105"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

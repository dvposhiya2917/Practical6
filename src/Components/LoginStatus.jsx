import React, { useState } from "react";

function LoginStatus() {
  const [login, setLogin] = useState(false);

  const handleLogin = () => {
    setLogin(true);
  };

  const handleLogout = () => {
    setLogin(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-600">

      <div className="bg-white w-[380px] rounded-2xl p-8 text-center shadow-2xl">

        <div className="text-6xl mb-5">
          {login}
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          User Login
        </h1>

        {/* Login Message */}
        {login && (
          <div className="mb-6 rounded-lg bg-green-100 p-4 text-green-700 font-semibold">
            Welcome! You are logged in successfully 🎉
          </div>
        )}

        {/* Buttons */}
        {!login ? (
          <button
            onClick={handleLogin}
            className="w-full rounded-lg bg-blue-600 py-3 text-white font-bold text-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full rounded-lg bg-red-500 py-3 text-white font-bold text-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}

      </div>

    </div>
  );
}

export default LoginStatus;
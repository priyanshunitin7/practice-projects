import React, { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("expand");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await axios.post("http://localhost:5000/api/generate", {
        prompt,
        mode,
      });
      setResult(res.data.result);
    } catch (err) {
      setResult("Error: " + err.message);
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Optional: Apply theme to body (for global styling)
  useEffect(() => {
    document.body.className = darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900";
  }, [darkMode]);

  return (
    <div className={`relative min-h-screen transition-all duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} p-6 font-sans`}>
      {/* Background blobs */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); opacity: 0.3; }
          50% { transform: translateY(-20px) scale(1.1); opacity: 0.5; }
        }
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.3;
          animation: float 8s ease-in-out infinite;
        }
        .blob1 { background: #9333ea; width: 300px; height: 300px; top: -10%; left: -10%; }
        .blob2 { background: #2563eb; width: 400px; height: 400px; bottom: -15%; right: -15%; animation-delay: 2s; }
        .blob3 { background: #ec4899; width: 250px; height: 250px; top: 30%; right: 5%; animation-delay: 4s; }
      `}</style>

      <div className="blob blob1" />
      <div className="blob blob2" />
      <div className="blob blob3" />

      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className="bg-gray-700 dark:bg-gray-200 dark:text-black text-white p-2 rounded-full text-xl shadow-md hover:scale-110 transition-transform"
        >
          {darkMode ? "🌞" : "🌙"}
        </button>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <h1 className="text-5xl font-extrabold mb-8 text-center text-blue-500 drop-shadow-md">
          🧠 PromptCraft
        </h1>

        <form
          onSubmit={handleSubmit}
          className={`space-y-6 p-8 rounded-2xl shadow-xl border ${darkMode ? "bg-gray-850 border-gray-700 bg-opacity-60 backdrop-blur" : "bg-white border-gray-300"}`}
        >
          {/* Prompt Input */}
          <div>
            <label className="block text-sm font-medium mb-2">Your Prompt</label>
            <textarea
              className={`w-full p-4 rounded-xl resize-none placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                darkMode ? "bg-gray-800 border border-gray-700 text-white" : "bg-gray-100 border border-gray-300 text-black"
              }`}
              placeholder="💡 Enter your basic idea or prompt here..."
              rows={6}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          {/* Mode Selector */}
          <div>
            <label className="block text-sm font-medium mb-2">Select Mode</label>
            <select
              className={`w-full p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                darkMode ? "bg-gray-800 border border-gray-700 text-white" : "bg-gray-100 border border-gray-300 text-black"
              }`}
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              <option value="expand">✨ Expand Prompt</option>
              <option value="casual">😎 Make Casual</option>
              <option value="professional">💼 Make Professional</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 transition-transform duration-150 px-6 py-3 rounded-xl text-lg font-semibold text-white flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 108 8h-4l3 3 3-3h-4a8 8 0 01-8 8 8 8 0 01-8-8z"
                  />
                </svg>
                Crafting...
              </>
            ) : (
              "🚀 Generate Prompt"
            )}
          </button>
        </form>

        {/* Result with Copy Button */}
        {result && (
          <div className={`mt-8 p-6 rounded-2xl shadow-lg border relative transition-all duration-300 ${
            darkMode ? "bg-gray-850 border-gray-700 bg-opacity-60 backdrop-blur" : "bg-white border-gray-300"
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-blue-400">🔍 Result</h2>
              <button
                onClick={handleCopy}
                className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md transition"
              >
                {copied ? "✅ Copied!" : "📋 Copy"}
              </button>
            </div>
            <p className="whitespace-pre-wrap leading-relaxed">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

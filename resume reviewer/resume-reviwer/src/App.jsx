import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Sun, Moon, FileText, Download, Sparkles } from "lucide-react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

const mockScores = [
  { name: "Skills", score: 85 },
  { name: "Experience", score: 72 },
  { name: "Education", score: 90 },
  { name: "Projects", score: 78 },
];

const suggestions = {
  Skills: [
    "Highlight key programming languages with concrete examples.",
    "Mention relevant certifications (e.g., AWS, PMP, etc.)",
  ],
  Experience: [
    "Quantify your achievements—use data where possible.",
    "List specific technologies/tools used in each role.",
  ],
  Education: [
    "Include coursework/projects for recent graduates.",
    "Add any honors/awards prominently.",
  ],
  Projects: [
    "Briefly describe project outcomes/impact.",
    "Provide links to code/design/demo if possible.",
  ],
};

const getEmoji = (score) => {
  if (score >= 90) return "👏";
  if (score > 75) return "👍";
  if (score > 60) return "🙂";
  return "⚠️";
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [resume, setResume] = useState("");
  const [analysisDone, setAnalysisDone] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    // Optionally, you can add a data-theme attribute for custom theming.
  }, [darkMode]);

  const handleReview = () => {
    setAnalyzing(true);
    setAnalysisDone(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisDone(true);
    }, 1500);
  };

  const handleDownload = () => {
    alert("This would download your suggestions as a PDF (not implemented in this demo).");
  };

  // For running typing effect on heading
  const textsToType = ["AI Resume Reviewer", "Review your resume"];
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typingSpeed = 150;
    const deletingSpeed = 75;

    const timeout = setTimeout(() => {
      const currentText = textsToType[textIndex];
      if (!isDeleting) {
        setDisplayedText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentText.length) {
          setIsDeleting(true);
          setCharIndex(charIndex);
        }
      } else {
        setDisplayedText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % textsToType.length);
          setCharIndex(0);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, textsToType]);

  return (
    <div className="min-h-screen transition-all bg-gradient-to-br from-gray-950 via-gray-900 to-slate-800 dark:from-gray-950 dark:to-slate-900 text-gray-200">
      <div className="container mx-auto p-6 max-w-5xl">
        <div className="flex justify-between items-center mb-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-fuchsia-500 to-purple-500 dark:from-blue-200 dark:via-fuchsia-400 dark:to-purple-300"
            style={{
              backgroundSize: "200% 200%",
              filter: "drop-shadow(0 0 5px rgb(99 102 241 / 0.7))",
              minWidth: "20rem",
              whiteSpace: "nowrap",
              overflow: "hidden",
              // Removed blinking caret styling here
            }}
          >
            <Sparkles className="inline mr-2 animate-pulse" />
            {displayedText}
          </motion.h1>
          <Button onClick={toggleTheme} variant="ghost">
            {darkMode ? (
              <Sun className="text-yellow-300" />
            ) : (
              <Moon className="text-gray-700" />
            )}
          </Button>
        </div>

        {/* The rest of your unchanged code... */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900/80 dark:bg-gray-900/80 p-6 rounded-2xl shadow-xl mb-12 border border-gray-800 backdrop-blur-lg"
        >
          <label className="block text-lg font-semibold text-gray-100 mb-3">
            Paste Your Resume:
          </label>
          <textarea
            rows={8}
            className="w-full p-4 text-base rounded-xl bg-gray-800 border border-gray-700 text-gray-100 resize-none shadow-inner focus:ring-2 focus:ring-blue-500 transition"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste your resume text here..."
          />
          <div className="text-right mt-4">
            <Button
              onClick={handleReview}
              disabled={analyzing || !resume}
              className="bg-blue-700 hover:bg-fuchsia-700 text-white px-6 py-2 rounded-lg font-semibold shadow transition duration-200"
            >
              <FileText className="mr-2 h-4 w-4" />
              {analyzing ? "Analyzing..." : "Analyze Resume"}
            </Button>
          </div>
        </motion.div>

        <AnimatePresence>
          {analyzing && (
            <motion.div
              key="loader"
              className="mb-12 rounded-2xl bg-gray-900/70 shadow-xl border border-gray-800 p-10 flex flex-col items-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-700 via-fuchsia-700 to-purple-700 mb-4 animate-pulse" />
              <p className="text-base text-gray-200">
                Analyzing resume <span className="dot-typing" />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {analysisDone && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {mockScores.map(({ name, score }) => (
                <Card
                  key={name}
                  className="rounded-2xl shadow-lg bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-gray-800"
                >
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xl font-semibold text-blue-200 dark:text-blue-300">
                        {name}
                      </h2>
                      <span className="ml-2 text-2xl">{getEmoji(score)}</span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${score}%` }}
                      transition={{ duration: 1.1 }}
                      className="h-3 rounded-full bg-gradient-to-r from-blue-500 via-fuchsia-600 to-purple-500"
                    />
                    <p className="mt-2 text-sm text-gray-400">
                      Score: <span className="text-blue-300 font-bold">{score}%</span>
                    </p>
                    <ul className="list-inside mt-3 space-y-2">
                      {suggestions[name]?.map((tip, idx) => (
                        <motion.li
                          key={idx}
                          className="text-sm text-gray-300"
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 * idx }}
                        >
                          • {tip}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}

              <Card className="col-span-1 md:col-span-2 rounded-2xl shadow-2xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-extrabold text-gray-100 tracking-wider">
                      Detailed Score Chart
                    </h2>
                    <Button
                      variant="ghost"
                      className="text-gray-200 border border-gray-700 hover:bg-gray-700 hover:text-white"
                      onClick={handleDownload}
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Suggestions PDF
                    </Button>
                  </div>
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={mockScores} barGap={20}>
                      <defs>
                        <linearGradient id="barDark1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="80%" stopColor="#312e81" />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="name"
                        stroke="#818cf8"
                        tick={{ fill: "#cbd5e1", fontWeight: 700, fontSize: 17 }}
                        axisLine={{ stroke: "#27272a" }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        stroke="#818cf8"
                        tick={{ fill: "#e0e7ef", fontWeight: 600, fontSize: 16 }}
                        axisLine={{ stroke: "#27272a" }}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          background: "#18181b",
                          color: "#fff",
                          borderRadius: 12,
                          fontWeight: "bold",
                          border: "1px solid #27272a",
                          fontSize: "1rem",
                        }}
                        itemStyle={{ color: "#818cf8" }}
                      />
                      <Bar
                        dataKey="score"
                        isAnimationActive={true}
                        animationDuration={1150}
                        fill="url(#barDark1)"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom CSS for animated dot-typing only, caret blink removed */}
      <style>{`
        .dot-typing {
          position: relative;
          left: 2px;
          width: 18px;
          height: 8px;
        }
        .dot-typing,
        .dot-typing::before,
        .dot-typing::after {
          content: '';
          position: absolute;
          display: inline-block;
          border-radius: 50%;
          width: 6px;
          height: 6px;
          background: #6366f1;
          left: 0;
          animation: dot-typing 1.3s infinite linear;
        }
        .dot-typing::before {
          left: 8px;
          animation-delay: 0.2s;
        }
        .dot-typing::after {
          left: 16px;
          animation-delay: 0.4s;
        }
        @keyframes dot-typing {
          0% { opacity: 0.3; }
          20% { opacity: 1; }
          100% { opacity: 0.3; }
        }
        /* Removed blink-caret keyframes */
      `}</style>
    </div>
  );
}

"use client";

import axios from "axios";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [careerGoal, setCareerGoal] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Student");
  const [isLoading, setIsLoading] = useState(false);
  const [roadmap, setRoadmap] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!careerGoal.trim()) {
      setError("Please enter your desired career role.");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const response = await axios.post("/api/generate", {
        careerGoal,
        experienceLevel,
      });

      setRoadmap(response.data.roadmap);
    } catch (error) {
      console.error("Error generating roadmap:", error);
      setError("Failed to generate roadmap. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="text-xl font-bold text-gray-800">
                Pathfinder AI
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
              <span>🚀 AI-Powered Career Guidance</span>
              <span>🇮🇳 Tailored for Indian Market</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto max-w-5xl py-12 px-4">
        <div className="space-y-10">
          {/* Hero Header */}
          <div className="text-center space-y-6">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
              ✨ Powered by Google Gemini AI
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              Pathfinder AI
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Your Personal AI Career Architect — Get personalized roadmaps
              crafted by advanced AI for the Indian tech ecosystem
            </h2>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Real-time AI Generation</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Market-specific Insights</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Actionable Roadmaps</span>
              </div>
            </div>
          </div>

          {/* Input Form */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-8">
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label
                    htmlFor="careerGoal"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    🎯 Desired Career Role
                  </label>
                  <input
                    id="careerGoal"
                    type="text"
                    placeholder="e.g., Software Development Engineer at Google, Product Manager at Flipkart"
                    value={careerGoal}
                    onChange={(e) => setCareerGoal(e.target.value)}
                    className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 text-gray-800 text-lg placeholder-gray-400 transition-all duration-200"
                  />
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="experienceLevel"
                    className="block text-sm font-semibold text-gray-700"
                  >
                    📊 Experience Level
                  </label>
                  <select
                    id="experienceLevel"
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-3 focus:ring-blue-500/20 focus:border-blue-500 text-gray-800 text-lg transition-all duration-200"
                  >
                    <option value="Student">🎓 Student / Fresh Graduate</option>
                    <option value="Early Career (0-2 years)">
                      🌱 Early Career (0-2 years)
                    </option>
                    <option value="Mid-Level (3-5 years)">
                      🚀 Mid-Level (3-5 years)
                    </option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center space-x-3">
                  <span className="text-xl">⚠️</span>
                  <span className="font-medium">{error}</span>
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-5 px-8 rounded-xl text-lg transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:transform-none disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                    <span>🤖 AI is crafting your roadmap...</span>
                  </>
                ) : (
                  <>
                    <span className="text-xl">✨</span>
                    <span>Generate My Personalized Career Path</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Display Area */}
          {roadmap ? (
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
                <h3 className="text-2xl font-bold text-white flex items-center space-x-3">
                  <span className="text-3xl">🗺️</span>
                  <span>Your Personalized Career Roadmap</span>
                </h3>
                <p className="text-blue-100 mt-2">
                  AI-generated insights tailored for your goals
                </p>
              </div>
              <div className="p-8">
                <div className="prose prose-lg max-w-none text-gray-800">
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => (
                        <h1 className="text-3xl font-bold text-gray-800 mb-6 pb-3 border-b-2 border-gray-200">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-2xl font-bold text-gray-700 mb-4 mt-8 flex items-center space-x-2">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-6">
                          {children}
                        </h3>
                      ),
                      p: ({ children }) => (
                        <p className="mb-4 leading-relaxed text-gray-700">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-none space-y-2 mb-6 pl-0">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-6 space-y-2 mb-6 text-gray-700">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="flex items-start space-x-3 text-gray-700">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{children}</span>
                        </li>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-bold text-gray-800">
                          {children}
                        </strong>
                      ),
                      em: ({ children }) => (
                        <em className="italic text-gray-600">{children}</em>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-blue-500 pl-6 py-2 bg-blue-50 rounded-r-lg my-4 text-gray-700 italic">
                          {children}
                        </blockquote>
                      ),
                      code: ({ children }) => (
                        <code className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm font-mono">
                          {children}
                        </code>
                      ),
                    }}
                  >
                    {roadmap}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ) : !isLoading ? (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center">
              <div className="max-w-2xl mx-auto space-y-4">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  Ready to Launch Your Career?
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Fill in your career goal and experience level above, then
                  click{" "}
                  <span className="font-semibold text-blue-600">
                    &quot;Generate My Personalized Career Path&quot;
                  </span>{" "}
                  to receive your AI-powered roadmap crafted specifically for
                  the Indian tech market!
                </p>
                <div className="flex justify-center space-x-4 mt-6 text-sm text-gray-500">
                  <span>⚡ Generated in seconds</span>
                  <span>•</span>
                  <span>🎯 Highly personalized</span>
                  <span>•</span>
                  <span>📊 Market-relevant</span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="text-xl font-bold text-white">Pathfinder AI</span>
          </div>
          <p className="text-gray-400 mb-6">
            Empowering careers with AI-driven insights for the Indian tech
            ecosystem
          </p>
          <div className="text-sm text-gray-500">
            Built with ❤️ for the Gen AI Hackathon • Powered by Google Gemini
          </div>
        </div>
      </footer>
    </div>
  );
}

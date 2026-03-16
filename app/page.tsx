"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/login");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden flex flex-col justify-between">
      {/* Floating shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-400 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-400 rounded-full opacity-30 blur-3xl"></div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-4 mt-20 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-700 mb-4">
          Manage Your Expenses Effortlessly
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-xl">
          Track, analyze, and optimize your personal expenses with ease. Make smarter financial decisions every day.
        </p>
        <Button
          onClick={handleLogin}
          className="px-8 py-4 rounded-xl text-white font-bold text-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600"
        >
          Login
        </Button>
      </div>

      {/* Essentials / Features Section */}
      <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-gray-200 max-w-4xl mx-auto my-20 p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-indigo-700">Why Choose Our Expense Manager?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="flex flex-col items-center text-center p-4 border rounded-xl shadow-sm hover:shadow-lg transition-shadow">
            <span className="text-4xl mb-2">💰</span>
            <h3 className="font-semibold text-lg">Track Spending</h3>
            <p className="text-gray-600">Easily add and monitor all your expenses in one place.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4 border rounded-xl shadow-sm hover:shadow-lg transition-shadow">
            <span className="text-4xl mb-2">📊</span>
            <h3 className="font-semibold text-lg">Visual Insights</h3>
            <p className="text-gray-600">Analyze your spending with charts and category breakdowns.</p>
          </div>
          <div className="flex flex-col items-center text-center p-4 border rounded-xl shadow-sm hover:shadow-lg transition-shadow">
            <span className="text-4xl mb-2">🔒</span>
            <h3 className="font-semibold text-lg">Secure</h3>
            <p className="text-gray-600">Your data is safe and private with Supabase authentication.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-600 relative z-10">
        &copy; {new Date().getFullYear()} Personal Expense Manager. All rights reserved.
      </footer>
    </div>
  );
}

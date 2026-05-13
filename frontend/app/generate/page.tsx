'use client'

import { useState } from "react";
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Logo } from '@/components/logo'
import { GeneratorForm } from '@/components/generator-form'

export default function GeneratePage() {

  const [roadmap, setRoadmap] = useState("");
  const [goal, setGoal] = useState("");
const [level, setLevel] = useState("");
const [hours, setHours] = useState("");
  const [loading, setLoading] = useState(false);
  

  const generateRoadmap = async () => {

    setLoading(true);

    try {

      const response = await fetch(
  "http://127.0.0.1:8000/generate-roadmap",
  {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      goal,
      level,
      hours,
    }),
  }
);

      const data = await response.json();

      setRoadmap(data.roadmap);

    } catch (error) {

      console.error(error);

    }

    setLoading(false);
  };

  return (

    <main className="min-h-screen bg-background">

      {/* Background effects */}
      <div className="fixed inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="fixed top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <Link href="/">
            <Logo />
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

        </div>
      </header>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Generate Your <span className="text-gradient">Learning Path</span>
          </h1>

          <p className="text-muted-foreground max-w-xl mx-auto">
            Answer a few questions about your goals and we&apos;ll create a personalized
            learning roadmap tailored just for you.
          </p>

        </motion.div>

        <div className="flex flex-col items-center gap-6">

          <GeneratorForm />
<input
  type="text"
  placeholder="Career Goal"
  value={goal}
  onChange={(e) => setGoal(e.target.value)}
  className="border p-3 rounded-lg w-full max-w-md"
/>

<input
  type="text"
  placeholder="Skill Level"
  value={level}
  onChange={(e) => setLevel(e.target.value)}
  className="border p-3 rounded-lg w-full max-w-md"
/>

<input
  type="text"
  placeholder="Study Hours Per Day"
  value={hours}
  onChange={(e) => setHours(e.target.value)}
  className="border p-3 rounded-lg w-full max-w-md"
/>
          <button
          
            onClick={generateRoadmap}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition"
          >
            Generate Roadmap
          </button>

          {loading && (
            <p className="text-white">
              Generating roadmap...
            </p>
          )}

          {roadmap && (
            <pre className="whitespace-pre-wrap max-w-4xl bg-black text-white p-6 rounded-lg overflow-auto">
              {roadmap}
            </pre>
          )}

        </div>

      </div>

    </main>
  )
}
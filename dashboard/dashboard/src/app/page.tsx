'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

import MetricsChart from '@/components/MetricsChart'
import MetricCard from '@/components/cards/MetricCard'
import { io } from 'socket.io-client'
import HistoryChart from '@/components/charts/HistoryChart'

export default function Home() {

  const [metrics, setMetrics] = useState<any[]>([])
  const [history, setHistory] = useState<any[]>([])

  useEffect(() => {

  axios
    .get('http://localhost:5000/metrics')
    .then((res) => {
      setMetrics(res.data)
    })

  const socket = io('http://localhost:5000')

  socket.on('metrics-update', (data) => {
    setMetrics(data)
  })

  return () => {
    socket.disconnect()
  }

  axios
  .get('http://localhost:5000/history')
  .then((res) => {
    setHistory(res.data)
  })

}, [])

  return (
    <div className="min-h-screen bg-[#151515] text-white flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-[#1B1B1B] border-r border-zinc-800 p-5">
        
        <h1 className="text-2xl font-bold mb-8">
          PerfAgent
        </h1>

        <nav className="space-y-3">
          
          <div className="bg-zinc-800 px-4 py-3 rounded-xl">
            Overview
          </div>

          <div className="px-4 py-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            Core Web Vitals
          </div>

          <div className="px-4 py-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            Regressions
          </div>

          <div className="px-4 py-3 rounded-xl hover:bg-zinc-800 cursor-pointer">
            JS Errors
          </div>

        </nav>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">

        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-6">

          <div>
            <h1 className="text-4xl font-bold">
              Frontend Monitoring
            </h1>

            <p className="text-zinc-400 mt-1">
              Real-time frontend performance observability
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl border border-zinc-700">
              Last 24h
            </button>

            <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl border border-zinc-700">
              Production
            </button>

            <button className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-xl">
              ● Live
            </button>

          </div>

        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-4 gap-4">

          {metrics.map((metric: any) => (
            <MetricCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
            />
          ))}

        </div>

        {/* Chart */}
        <MetricsChart />
        <HistoryChart data={history} />

        {/* Regression Panel */}

<div className="mt-6 bg-[#1E1E1E] border border-zinc-800 rounded-2xl p-5">

  <div className="flex items-center justify-between mb-5">
    
    <h3 className="text-2xl font-semibold">
      Detected Regressions
    </h3>

    <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl">
      Analyze All
    </button>

  </div>

  <div className="space-y-4">

    <div className="border border-red-500/30 bg-red-500/10 rounded-xl p-4">

      <div className="flex justify-between items-center mb-2">

        <h4 className="text-lg font-semibold">
          LCP Regression
        </h4>

        <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full">
          High
        </span>

      </div>

      <p className="text-zinc-300">
        Largest Contentful Paint increased from 2.1s → 4.4s after deployment.
      </p>

    </div>

    <div className="border border-yellow-500/30 bg-yellow-500/10 rounded-xl p-4">

      <div className="flex justify-between items-center mb-2">

        <h4 className="text-lg font-semibold">
          INP Degradation
        </h4>

        <span className="bg-yellow-500 text-black text-xs px-3 py-1 rounded-full">
          Medium
        </span>

      </div>

      <p className="text-zinc-300">
        Interaction latency increased on mobile devices.
      </p>

    </div>

  </div>

</div>

        {/* JS Errors Panel */}

<div className="mt-6 bg-[#1E1E1E] border border-zinc-800 rounded-2xl p-5">

  <div className="flex justify-between items-center mb-5">
    
    <h3 className="text-2xl font-semibold">
      JS Errors
    </h3>

    <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
      7 Active
    </span>

  </div>

  <div className="space-y-3">

    <div className="border border-zinc-800 rounded-xl p-4 hover:bg-zinc-900 transition">
      
      <div className="flex justify-between mb-2">

        <p className="font-semibold">
          TypeError: Cannot read property 'map'
        </p>

        <span className="text-red-400 text-sm">
          Critical
        </span>

      </div>

      <p className="text-zinc-400 text-sm">
        src/components/Dashboard.tsx:42
      </p>

    </div>

    <div className="border border-zinc-800 rounded-xl p-4 hover:bg-zinc-900 transition">
      
      <div className="flex justify-between mb-2">

        <p className="font-semibold">
          Failed to fetch API response
        </p>

        <span className="text-yellow-400 text-sm">
          Warning
        </span>

      </div>

      <p className="text-zinc-400 text-sm">
        /api/metrics endpoint timeout
      </p>

    </div>

    <div className="border border-zinc-800 rounded-xl p-4 hover:bg-zinc-900 transition">
      
      <div className="flex justify-between mb-2">

        <p className="font-semibold">
          Uncaught ReferenceError
        </p>

        <span className="text-orange-400 text-sm">
          Medium
        </span>

      </div>

      <p className="text-zinc-400 text-sm">
        analytics.js:18
      </p>

    </div>

  </div>

</div>

        {/* AI Insights */}

<div className="mt-6 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-2xl p-6">

  <div className="flex items-center gap-3 mb-5">

    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold">
      AI
    </div>

    <div>

      <h3 className="text-2xl font-semibold">
        AI Insights
      </h3>

      <p className="text-zinc-400 text-sm">
        Automated frontend performance analysis
      </p>

    </div>

  </div>

  <div className="space-y-5">

    <div className="bg-black/30 border border-zinc-700 rounded-xl p-4">

      <h4 className="font-semibold text-lg mb-2">
        Root Cause Analysis
      </h4>

      <p className="text-zinc-300 leading-relaxed">
        LCP regression likely caused by a newly added analytics bundle.
        Bundle size increased by 320KB after deployment #4812,
        affecting mobile users on slower networks.
      </p>

    </div>

    <div className="bg-black/30 border border-zinc-700 rounded-xl p-4">

      <h4 className="font-semibold text-lg mb-3">
        Suggested Optimizations
      </h4>

      <ul className="space-y-2 text-zinc-300">

        <li>
          • Lazy load analytics scripts
        </li>

        <li>
          • Split vendor bundle using dynamic imports
        </li>

        <li>
          • Compress hero images using WebP
        </li>

        <li>
          • Enable CDN caching for static assets
        </li>

      </ul>

    </div>

    <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">

      <h4 className="font-semibold text-lg mb-2 text-green-400">
        Impact Prediction
      </h4>

      <p className="text-zinc-300">
        Applying recommended fixes may reduce LCP by approximately 38%.
      </p>

    </div>

  </div>

</div>

      </main>

    </div>
  )
}
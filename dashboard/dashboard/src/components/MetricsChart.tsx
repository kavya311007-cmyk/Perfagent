'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { time: '00:00', lcp: 1.9 },
  { time: '04:00', lcp: 2.1 },
  { time: '08:00', lcp: 2.0 },
  { time: '12:00', lcp: 2.3 },
  { time: '16:00', lcp: 2.8 },
  { time: '20:00', lcp: 2.5 },
]

export default function MetricsChart() {
  return (
    <div className="bg-[#1E1E1E] border border-zinc-800 rounded-2xl p-5 mt-6">
      
      <h3 className="text-xl font-semibold mb-4">
        LCP Metrics — Last 24 Hours
      </h3>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          
          <LineChart data={data}>
            
            <XAxis
              dataKey="time"
              stroke="#888888"
            />

            <YAxis
              stroke="#888888"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="lcp"
              stroke="#ef4444"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>
      </div>

    </div>
  )
}
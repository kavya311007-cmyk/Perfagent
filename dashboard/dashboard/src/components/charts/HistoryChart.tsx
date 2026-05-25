'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

type HistoryChartProps = {
  data: any[]
}

export default function HistoryChart({
  data,
}: HistoryChartProps) {

  const formattedData = data.map((entry) => ({
    time: new Date(entry.timestamp).toLocaleTimeString(),

    lcp: parseFloat(
      entry.metrics.find(
        (m: any) => m.title === 'LCP'
      )?.value || 0
    ),
  }))

  return (
    <div className="mt-6 bg-[#1E1E1E] border border-zinc-800 rounded-2xl p-5">

      <h3 className="text-2xl font-semibold mb-5">
        Historical LCP Trend
      </h3>

      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={formattedData}>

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
              stroke="#3b82f6"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}
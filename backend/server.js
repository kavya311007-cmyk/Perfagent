const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')

const app = express()

let metricsHistory = []
let regressions = []

app.use(cors())
app.use(express.json())

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
  },
})

app.get('/', (req, res) => {
  res.send('PerfAgent Backend Running 🚀')
})

app.get('/metrics', (req, res) => {
  res.json([
    {
      title: 'LCP',
      value: '2.4s',
    },
    {
      title: 'CLS',
      value: '0.08',
    },
    {
      title: 'TTFB',
      value: '420ms',
    },
    {
      title: 'INP',
      value: '210ms',
    },
  ])
})

io.on('connection', (socket) => {
  console.log('Client connected')

  setInterval(() => {

    const liveMetrics = [
      {
        title: 'LCP',
        value: `${(2 + Math.random()).toFixed(2)}s`,
      },
      {
        title: 'CLS',
        value: `${(Math.random() * 0.1).toFixed(2)}`,
      },
      {
        title: 'TTFB',
        value: `${Math.floor(300 + Math.random() * 200)}ms`,
      },
      {
        title: 'INP',
        value: `${Math.floor(150 + Math.random() * 100)}ms`,
      },
    ]

    metricsHistory.push({
  timestamp: new Date(),
  metrics: liveMetrics,
})

const lcpMetric = liveMetrics.find(
  (m) => m.title === 'LCP'
)

const lcpValue = parseFloat(lcpMetric.value)

if (lcpValue > 2.7) {

  regressions.push({
    type: 'LCP Regression',
    severity: 'High',
    message: `LCP increased to ${lcpMetric.value}`,
    timestamp: new Date(),
  })

}

    socket.emit('metrics-update', liveMetrics)

  }, 3000)
})

app.get('/history', (req, res) => {
  res.json(metricsHistory)
})

app.get('/regressions', (req, res) => {
  res.json(regressions)
})

server.listen(5000, () => {
  console.log('Server running on port 5000')
})
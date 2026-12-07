const express = require('express')
const cors = require('cors')
require('dotenv').config()

const PORT = process.env.PORT || 3001
const app = express()

app.use(cors())
app.use(express.json())

let notes = [
  {
    id: "1",
    content: "Project 1",
    status: "ongoing"
  },
  {
    id: "2",
    content: "Project 2",
    status: "finished"
  }
]

app.get('/', (req, res) => {
  res.send('<h1>Hello World!</h1>')
})

app.get('/api/notes', (req, res) => {
  res.json(notes)
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
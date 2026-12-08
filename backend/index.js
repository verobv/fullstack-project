const express = require('express')
const cors = require('cors');
const app = express()

app.use(cors());

const { PORT } = require('./utils/config')
const { connectToDatabase } = require('./utils/db')

const papersRouter = require('./controllers/papers')

const errorHandler = (error, req, res, next) => {
  console.error(error.message)

  if (
    error.name === 'SequelizeValidationError' ||
    error.name === 'SequelizeUniqueConstraintError'
  ) {
    return res.status(400).json({ 
      error: error.errors.map(e => e.message) 
    })
  } 

  next(error)
}

app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).send('OK')
})

app.use('/api/papers', papersRouter)

// this has to be the last loaded middleware, also all the routes should be registered before this!
app.use(errorHandler)

const start = async () => {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()
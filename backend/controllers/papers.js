const router = require('express').Router()
const { Op } = require('sequelize')

const { Paper } = require('../models')

const paperFinder = async (req, res, next) => {
  try {
    req.paper = await Paper.findByPk(req.params.id)
    
    if (!req.paper) {
        return res.status(404).end()
    }
    
    next()
  } catch (error) {
    next(error)
  }
}

// list all papers, allow filtering 
router.get('/', async (req, res) => {
  const where = {}

  if (req.query.search) {
    where[Op.or] = [
      {
        title: {
          [Op.iLike]: `%${req.query.search}%`
        },
      },
      {
        author: {
          [Op.iLike]: `%${req.query.search}%`
        }
      }
    ] 
  }

  const papers = await Paper.findAll({ where })
  res.json(papers)
})

// add a new paper
router.post('/', async (req, res, next) => {
  try {
    const paper = await Paper.create({...req.body})
    return res.json(paper)
  } catch(error) {
    next(error)
  }
})

// get one specific paper by id
router.get('/:id', paperFinder, async (req, res) => {
  res.json(req.paper)
})

// delete a paper
router.delete('/:id', paperFinder, async (req, res) => {
  await req.paper.destroy()
  res.status(204).end()
})

router.put('/:id', paperFinder, async (req, res) => {
  try {
    req.paper.readingStatus = req.body.readingStatus
    await req.paper.save()
    res.json(req.paper)
  } catch (error) {
    next(error)
  }
})

module.exports = router
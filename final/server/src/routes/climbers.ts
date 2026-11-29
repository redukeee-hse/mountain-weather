// API альпинистов: /api/climbers
import { Router } from 'express'
import { prisma } from '../db'
import { climberSchema, idSchema } from '../validation'

export const climbersRouter = Router()

// Вместе с альпинистом отдаём вершины, на которые он поднялся первым
const withMountains = {
  mountains: {
    select: { id: true, name: true, elevation: true, firstAscentYear: true },
    orderBy: { elevation: 'desc' as const },
  },
}

// GET /api/climbers — список по алфавиту
climbersRouter.get('/', async (req, res) => {
  const climbers = await prisma.climber.findMany({ include: withMountains, orderBy: { name: 'asc' } })
  res.json(climbers)
})

// GET /api/climbers/2 — один альпинист
climbersRouter.get('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const climber = await prisma.climber.findUnique({ where: { id }, include: withMountains })
  if (!climber) {
    res.status(404).json({ error: 'Альпинист не найден' })
    return
  }
  res.json(climber)
})

// POST /api/climbers — создать альпиниста
climbersRouter.post('/', async (req, res) => {
  const data = climberSchema.parse(req.body)
  const climber = await prisma.climber.create({ data, include: withMountains })
  res.status(201).json(climber)
})

// PUT /api/climbers/2 — изменить альпиниста
climbersRouter.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const data = climberSchema.parse(req.body)
  const climber = await prisma.climber.update({ where: { id }, data, include: withMountains })
  res.json(climber)
})

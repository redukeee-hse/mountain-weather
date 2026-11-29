// API вершин: /api/mountains
import { Router } from 'express'
import { prisma } from '../db'
import { idSchema, mountainSchema } from '../validation'

export const mountainsRouter = Router()

// Вместе с вершиной всегда отдаём её горную систему и первовосходителя
const withRelations = { range: true, climber: true }

// GET /api/mountains — список, от самой высокой
mountainsRouter.get('/', async (req, res) => {
  const mountains = await prisma.mountain.findMany({
    include: withRelations,
    orderBy: { elevation: 'desc' },
  })
  res.json(mountains)
})

// GET /api/mountains/5 — одна вершина
mountainsRouter.get('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const mountain = await prisma.mountain.findUnique({ where: { id }, include: withRelations })
  if (!mountain) {
    res.status(404).json({ error: 'Вершина не найдена' })
    return
  }
  res.json(mountain)
})

// POST /api/mountains — создать вершину
mountainsRouter.post('/', async (req, res) => {
  const data = mountainSchema.parse(req.body)
  const mountain = await prisma.mountain.create({ data, include: withRelations })
  res.status(201).json(mountain)
})

// PUT /api/mountains/5 — изменить вершину (присылаем все поля формы)
mountainsRouter.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const data = mountainSchema.parse(req.body)
  const mountain = await prisma.mountain.update({ where: { id }, data, include: withRelations })
  res.json(mountain)
})

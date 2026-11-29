// API горных систем: /api/ranges
import { Router } from 'express'
import { prisma } from '../db'
import { idSchema, rangeSchema } from '../validation'

export const rangesRouter = Router()

// Вместе с горной системой отдаём её вершины (только нужные поля)
const withMountains = {
  mountains: {
    select: { id: true, name: true, elevation: true },
    orderBy: { elevation: 'desc' as const },
  },
}

// GET /api/ranges — список по алфавиту
rangesRouter.get('/', async (req, res) => {
  const ranges = await prisma.range.findMany({ include: withMountains, orderBy: { name: 'asc' } })
  res.json(ranges)
})

// GET /api/ranges/3 — одна горная система
rangesRouter.get('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const range = await prisma.range.findUnique({ where: { id }, include: withMountains })
  if (!range) {
    res.status(404).json({ error: 'Горная система не найдена' })
    return
  }
  res.json(range)
})

// POST /api/ranges — создать горную систему
rangesRouter.post('/', async (req, res) => {
  const data = rangeSchema.parse(req.body)
  const range = await prisma.range.create({ data, include: withMountains })
  res.status(201).json(range)
})

// PUT /api/ranges/3 — изменить горную систему
rangesRouter.put('/:id', async (req, res) => {
  const id = idSchema.parse(req.params.id)
  const data = rangeSchema.parse(req.body)
  const range = await prisma.range.update({ where: { id }, data, include: withMountains })
  res.json(range)
})

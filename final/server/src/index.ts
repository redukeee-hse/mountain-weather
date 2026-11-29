// Точка входа сервера: Express + общий обработчик ошибок.
import cors from 'cors'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'
import { Prisma } from './generated/prisma/client'
import { climbersRouter } from './routes/climbers'
import { mountainsRouter } from './routes/mountains'
import { rangesRouter } from './routes/ranges'

const app = express()

app.use(cors()) // бэкофис и сайт работают на других портах — разрешаем им запросы
app.use(express.json()) // тело запроса в формате JSON → req.body

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.use('/api/mountains', mountainsRouter)
app.use('/api/ranges', rangesRouter)
app.use('/api/climbers', climbersRouter)

// Неизвестный адрес
app.use((req, res) => {
  res.status(404).json({ error: 'Такого адреса в API нет' })
})

// Все ошибки из обработчиков попадают сюда (Express 5 ловит и ошибки async-функций)
app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  // Неверные данные от клиента → 400 и текст ошибки для каждого поля
  if (error instanceof ZodError) {
    const fields: Record<string, string> = {}
    for (const issue of error.issues) {
      fields[issue.path.join('.') || 'id'] ??= issue.message
    }
    res.status(400).json({ error: 'Проверьте введённые данные', fields })
    return
  }

  // Ошибки базы, понятные пользователю
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'Запись не найдена' })
      return
    }
    if (error.code === 'P2003') {
      res.status(400).json({ error: 'Связанная запись (горная система или альпинист) не найдена' })
      return
    }
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'Запись с таким названием уже есть' })
      return
    }
  }

  // Неверный JSON в теле запроса
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: 'Тело запроса — не JSON' })
    return
  }

  console.error(error)
  res.status(500).json({ error: 'Ошибка сервера' })
})

const port = Number(process.env.PORT) || 4000
app.listen(port, () => {
  console.log(`API работает: http://localhost:${port}/api`)
})

// Подключение к базе PostgreSQL через Prisma.
// Адрес базы берётся из файла .env (переменная DATABASE_URL).
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/prisma/client'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

export const prisma = new PrismaClient({ adapter })

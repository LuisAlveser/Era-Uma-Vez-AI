import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@/app/generated/prisma/client'

const conexao = `${process.env.DATABASE_URL}`

const pool = new Pool({ connectionString: conexao })
const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({ adapter })

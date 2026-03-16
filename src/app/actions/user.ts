'use server'

import { db } from '@/lib/db'
import { requireAuth } from '@/lib/auth/session'
import { UpdateUserSchema } from '@/lib/validations/user'
import { toApiError } from '@/lib/utils/errors'
import bcrypt from 'bcryptjs'
import { CreateUserSchema } from '@/lib/validations/user'

export async function updateCurrentUser(data: unknown) {
  const session = await requireAuth()
  const validated = UpdateUserSchema.parse(data)

  return await db.user.update({
    where: { id: session.user.id },
    data: validated,
    select: { id: true, email: true, name: true },
  })
}

export async function registerUser(data: unknown) {
  const validated = CreateUserSchema.parse(data)

  const existing = await db.user.findUnique({ where: { email: validated.email } })
  if (existing) {
    throw new Error('Email already in use')
  }

  const hashedPassword = await bcrypt.hash(validated.password, 12)

  return await db.user.create({
    data: {
      email: validated.email,
      name: validated.name,
      password: hashedPassword,
    },
    select: { id: true, email: true, name: true },
  })
}

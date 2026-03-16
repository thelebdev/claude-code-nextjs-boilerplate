/**
 * CRUD Pattern Example
 * Copy this pattern for new entities.
 * Replace "Entity" / "entity" with your model name.
 */

import { db } from '@/lib/db'
import { z } from 'zod'
import { NotFoundError } from '@/lib/utils/errors'

// 1. Define validation schema
const EntitySchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  description: z.string().max(1000).optional(),
})

export type CreateEntityInput = z.infer<typeof EntitySchema>
export type UpdateEntityInput = Partial<CreateEntityInput>

// 2. Create
export async function createEntity(data: unknown) {
  const validated = EntitySchema.parse(data)
  return await db.user.create({ data: { email: validated.name, password: '' } }) // Replace with your model
}

// 3. Read single
export async function getEntity(id: string) {
  const entity = await db.user.findUnique({ where: { id } })
  if (!entity) throw new NotFoundError('Entity')
  return entity
}

// 4. Update
export async function updateEntity(id: string, data: unknown) {
  const validated = EntitySchema.partial().parse(data)
  return await db.user.update({ where: { id }, data: { name: validated.name } }) // Adjust fields
}

// 5. Delete
export async function deleteEntity(id: string) {
  return await db.user.delete({ where: { id } })
}

// 6. List with pagination
export async function listEntities(page = 1, pageSize = 20) {
  const skip = (page - 1) * pageSize
  const [items, total] = await Promise.all([
    db.user.findMany({ skip, take: pageSize, orderBy: { createdAt: 'desc' } }),
    db.user.count(),
  ])
  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
    hasMore: skip + items.length < total,
  }
}

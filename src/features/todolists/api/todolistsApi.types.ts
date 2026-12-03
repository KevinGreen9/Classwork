import {z} from "zod/v4";

export const domainTodolistSchema =z.object({
    id: z.string(),
    title: z.string(),
    addedAt: z.iso.datetime(),
    order: z.int(),
})
export type Todolist = z.infer<typeof domainTodolistSchema>
export type TodolistAttributes = Omit<Todolist, 'id'>


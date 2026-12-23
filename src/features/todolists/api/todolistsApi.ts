import {instance} from "../../../common/instance";
import {Todolist, TodolistAttributes} from "./todolistsApi.types.ts";
import {ApiResource, BaseResponse} from "../../../common/types";
import {DomainTodolist} from "../model/todolistsSlice.ts";
import {baseApi} from "../../../App/baseApi.ts";

export const todolistsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTodolists: build.query<DomainTodolist[], void>({
            query: () => "boards/my",
            providesTags: ['Todolists'],
            transformResponse: (res: BaseResponse<ApiResource<TodolistAttributes>[]>): DomainTodolist[] =>
                res.data.map(({ id, attributes }) => ({
                    id,
                    ...attributes,
                    filter: "all",
                    entityStatus: "idle"
                }))
        }),
        addTodolist: build.mutation<BaseResponse<ApiResource<TodolistAttributes>>, string>({
            query: (title) => ({
                url: "boards",
                method: "POST",
                body: { data: { type: "boards", attributes: { title } } }
            }),
            invalidatesTags: ['Todolists']
        }),
        removeTodolist: build.mutation<void, string>({
            query: (id) => ({
                url: `boards/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Todolists']
        }),
        updateTodolistTitle: build.mutation<void, { id: string; title: string }>({
            query: ({ id, title }) => ({
                url: `boards/${id}`,
                method: "PATCH",
                body: { data: { type: "boards", attributes: { title } } },
            }),
            invalidatesTags: ['Todolists']
        }),
    })
})

export const { useGetTodolistsQuery, useAddTodolistMutation, useRemoveTodolistMutation, useUpdateTodolistTitleMutation } = todolistsApi


const toTodolist = ({ id, attributes }: ApiResource<TodolistAttributes>): Todolist => ({
    id,
    ...attributes,
})

export const _todolistsApi = {
   async getTodolists() {
     const res =  await instance.get<BaseResponse<ApiResource<TodolistAttributes>[]>>(`/boards/my`)
         return  res.data.data.map(toTodolist)
   },
    async changeTodolist(payload: {id: string, title: string}) {
       const {id, title} = payload
       const res =  await instance.patch<BaseResponse<ApiResource<TodolistAttributes>>>(`/boards/${id}`, {
           data: {type: "boards", attributes: { title }},
       })
        return toTodolist(res.data.data)
    },

   async deleteTodolist(id: string) {
       await instance.delete(`/boards/${id}`)
    }

}
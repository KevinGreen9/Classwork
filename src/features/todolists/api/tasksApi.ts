import {instance} from "../../../common/instance";
import {DomainTask, GetTasksResponse, TaskAttributes, TasksData, UpdateTaskModel} from "./tasksApi.types.ts";
import {ApiResource, BaseResponse} from "../../../common/types";
import {baseApi} from "../../../App/baseApi.ts";


export const tasksApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTasks: build.query<TasksData, string>({
            query: (todolistId) => `/boards/${todolistId}/tasks`,
            providesTags: ['Task'],
            transformResponse: (res: GetTasksResponse, _meta, todolistId): TasksData   => ({
                    items: res.data.map((task) => toDomainTask(task, todolistId)),
                    totalCount: res.meta.totalCount,
                }),
        }),
        createTask: build.mutation<BaseResponse<ApiResource<TaskAttributes>>, { todolistId: string, title: string}>({
            query: ({todolistId, title}) => ({
                url: `/boards/${todolistId}/tasks`,
                method: "POST",
                body: {data: {type: "tasks", attributes: { todolistId, title}}}
            }),
            invalidatesTags: ['Task']
        }),
        deleteTask: build.mutation<void, {todolistId: string, taskId: string}>({
            query: ({todolistId, taskId}) => ({
                url: `/boards/${todolistId}/tasks/${taskId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Task']
        }),
        updateTask: build.mutation<void, { todolistId: string, taskId: string, model: UpdateTaskModel}>({
            query: ({todolistId, taskId, model}) => ({
                url: `/boards/${todolistId}/tasks/${taskId}`,
                method: "PATCH",
                body: {data: {type: "tasks", attributes: model}}
            }),
            invalidatesTags: ['Task']
        })
    })
})



export const {useGetTasksQuery, useCreateTaskMutation, useDeleteTaskMutation, useUpdateTaskMutation} = tasksApi


const toDomainTask = ({id, attributes}: ApiResource<TaskAttributes>, todolistId: string): DomainTask => ({
    id,
    ...attributes,
    todolistId,
})

export const _tasksApi = {
    async getTasks(todolistId: string) {
        const res = await instance.get<GetTasksResponse>(`/boards/${todolistId}/tasks`);
        return res.data.data.map((task) => toDomainTask(task, todolistId));
    },
    async createTask(payload: { todolistId: string, title: string }) {
        const {todolistId, title} = payload
        const res = await instance.post<BaseResponse<ApiResource<TaskAttributes>>>(`/boards/${todolistId}/tasks`, {
            data: {type: "tasks", attributes: {title}},
        });
        return toDomainTask(res.data.data, todolistId);
    },
    async updateTask(payload: { todolistId: string, taskId: string, model: UpdateTaskModel }) {
        const {todolistId, taskId, model} = payload
        const res = await instance.patch<BaseResponse<ApiResource<TaskAttributes>>>(`/boards/${todolistId}/tasks/${taskId}`, {
            data: {type: "tasks", attributes: model},
        });
        return toDomainTask(res.data.data, todolistId)
    },
    async deleteTask(payload: { todolistId: string, taskId: string }) {
        const {todolistId, taskId} = payload
        await instance.delete(`/boards/${todolistId}/tasks/${taskId}`)
    }
}
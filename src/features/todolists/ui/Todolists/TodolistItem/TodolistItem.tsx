import {Tasks} from "./Tasks/Tasks"
import {TodolistTitle} from "./TodolistTitle/TodolistTitle"
import {FilterButtons} from "./FilterButton/FilterButton.tsx";
import {AddItemForm} from "../../../../../common/components";
import {DomainTodolist} from "../../../model/todolistsSlice.ts";
import {useCreateTaskMutation} from "../../../api/tasksApi.ts";

type Props = {
    todolist: DomainTodolist
}

export const TodolistItem = ({todolist}: Props) => {

    const [addTask] = useCreateTaskMutation()

    const createTask = (title: string) => {
        addTask(({todolistId: todolist.id, title}))
    }

    return (
        <div>
            <TodolistTitle todolist={todolist}/>
            <AddItemForm addItem={createTask} disabled={todolist.entityStatus === 'loading'}/>
            <Tasks todolist={todolist}/>
            <FilterButtons todolist={todolist}/>
        </div>
    )
}

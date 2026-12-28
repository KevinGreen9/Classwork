import {TaskItem} from "./TaskItem/TaskItem"
import List from "@mui/material/List"
import {DomainTodolist} from "../../../../model/todolistsSlice.ts";
import {DomainTask} from "../../../../api/tasksApi.types.ts";
import {TaskStatus} from "../../../../../../common/enums";
import {useGetTasksQuery} from "../../../../api/tasksApi.ts";

type Props = {
    todolist: DomainTodolist
}

export const Tasks = ({ todolist }: Props) => {
    const { id, filter } = todolist

    const {data} = useGetTasksQuery(id)

    let filteredTasks = data?.items
    if (filter === "active") {
        filteredTasks = filteredTasks?.filter((task) => task.status === TaskStatus.New)
    }
    if (filter === "completed") {
        filteredTasks = filteredTasks?.filter((task) => task.status === TaskStatus.Completed)
    }



    return (
        <>
            {filteredTasks?.length === 0 ? (
                <p>Тасок нет</p>
            ) : (
                <List>
                    {filteredTasks?.map((task: DomainTask) => (
                        <TaskItem key={task.id} task={task} todolistId={id} todolist={todolist}/>
                    ))}
                </List>
            )}
        </>
    )
}

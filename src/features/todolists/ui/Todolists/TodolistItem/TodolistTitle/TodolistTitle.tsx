import DeleteIcon from "@mui/icons-material/Delete"
import IconButton from "@mui/material/IconButton"
import styles from "./TodolistTitle.module.css"
import {EditableSpan} from "../../../../../../common/components";
import {DomainTodolist} from "../../../../model/todolistsSlice.ts";
import {useRemoveTodolistMutation, useUpdateTodolistTitleMutation} from "../../../../api/todolistsApi.ts";

type Props = {
    todolist: DomainTodolist
}

export const TodolistTitle = ({ todolist }: Props) => {
    const { id, title, entityStatus } = todolist

    const [removeTodolist] = useRemoveTodolistMutation()
    const [updateTodolistTitle] = useUpdateTodolistTitleMutation()

    const deleteTodolist = () => {
        removeTodolist(id)
    }

    const changeTodolistTitle = (title: string) => {
        updateTodolistTitle({ id, title })
    }

    const isTodolistStatusLoading = entityStatus === "loading"

    return (
        <div className={styles.container}>
            <h3>
                <EditableSpan value={title} onChange={changeTodolistTitle} disabled={isTodolistStatusLoading} />
            </h3>
            <IconButton onClick={deleteTodolist} disabled={isTodolistStatusLoading}>
                <DeleteIcon />
            </IconButton>
        </div>
    )
}
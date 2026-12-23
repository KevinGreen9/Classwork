import {TodolistItem} from "./TodolistItem/TodolistItem"
import Paper from "@mui/material/Paper"
import {Grid} from "@mui/material";
import {useGetTodolistsQuery} from "../../api/todolistsApi.ts";

export const Todolists = () => {
   const {data: todolists} = useGetTodolistsQuery()

    return (
        <>
            {todolists?.map((todolist) => (
                <Grid key={todolist.id}>
                    <Paper sx={{ p: "0 20px 20px 20px" }}>
                        <TodolistItem todolist={todolist} />
                    </Paper>
                </Grid>
            ))}
        </>
    )
}

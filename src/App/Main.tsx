import {useAppSelector} from "../common/hooks";
import {AddItemForm} from "../common/components";
import {Todolists} from "../features/todolists/ui/Todolists/Todolists.tsx";
import {Container, Grid} from "@mui/material";
import {Path} from "../common/routing";
import {Navigate} from 'react-router'
import {useAddTodolistMutation} from "../features/todolists/api/todolistsApi.ts";
import {selectIsLoggedIn} from "./appSlice.ts";


export const Main = () => {
    const [addTodolist] = useAddTodolistMutation()

    const isLoggedIn = useAppSelector(selectIsLoggedIn)

    if(!isLoggedIn) {
        return <Navigate to={Path.Login}/>
    }

    return (
        <Container maxWidth={"lg"}>
            <Grid container sx={{ mb: "30px" }}>
                <AddItemForm addItem={addTodolist} />
            </Grid>
            <Grid container spacing={4}>
                <Todolists />
            </Grid>
        </Container>
    )
}

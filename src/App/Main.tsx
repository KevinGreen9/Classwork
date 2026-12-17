import {useAppDispatch, useAppSelector} from "../common/hooks";
import {createTodolistTC} from "../features/todolists/model/todolistsSlice.ts";
import {AddItemForm} from "../common/components";
import {Todolists} from "../features/todolists/ui/Todolists/Todolists.tsx";
import {Container, Grid} from "@mui/material";
import {Path} from "../common/routing";
import {selectIsLoggedIn} from "../features/auth/model/authSlice.ts";
import {Navigate} from 'react-router'


export const Main = () => {
    const dispatch = useAppDispatch()
    const isLoggedIn = useAppSelector(selectIsLoggedIn)

    const createTodolist = (title: string) => {
        dispatch(createTodolistTC(title))
    }

    if(!isLoggedIn) {
        return <Navigate to={Path.Login}/>
    }

    return (
        <Container maxWidth={"lg"}>
            <Grid container sx={{ mb: "30px" }}>
                <AddItemForm addItem={createTodolist} />
            </Grid>
            <Grid container spacing={4}>
                <Todolists />
            </Grid>
        </Container>
    )
}

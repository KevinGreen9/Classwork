import MenuIcon from "@mui/icons-material/Menu"
import AppBar from "@mui/material/AppBar"
import Container from "@mui/material/Container"
import IconButton from "@mui/material/IconButton"
import Switch from "@mui/material/Switch"
import Toolbar from "@mui/material/Toolbar"
import {containerSx} from "../../styles";
import {useAppDispatch, useAppSelector} from "../../hooks";
import {NavButton} from "../NavButton/NavButton"
import {
    changeThemeModeAC,
    selectIsLoggedIn,
    selectStatus,
    selectThemeMode,
    setIsLoggedInAC, setIsLoginAC, userLogin
} from "../../../App/appSlice.ts";
import {getTheme} from "../../theme";
import LinearProgress from "@mui/material/LinearProgress";
import {useLogoutMutation} from "../../../features/auth/api/authApi.ts";
import {AUTH_TOKEN, REFRESH_TOKEN} from "../../constants";
import {clearDataAC} from "../../actions";

export const Header = () => {
    const isLoggedIn = useAppSelector(selectIsLoggedIn);
    const login = useAppSelector(userLogin);
    const themeMode = useAppSelector(selectThemeMode)
    const status = useAppSelector(selectStatus)

    const dispatch = useAppDispatch()

    const [logout] = useLogoutMutation()

    const theme = getTheme(themeMode)

    const changeMode = () => {
        dispatch(changeThemeModeAC({ themeMode: themeMode === "light" ? "dark" : "light" }))
    }
    const logoutHandler = () => {
        logout().then((res) => {
            if(!res.error) {
                localStorage.removeItem(AUTH_TOKEN)
                localStorage.removeItem(REFRESH_TOKEN)
                dispatch(setIsLoggedInAC({ isLoggedIn: false }))
                dispatch(setIsLoginAC({ login: '' }))
                dispatch(clearDataAC({tasks: {}, todolists: []}))

            }
        })
    }

    return (
        <AppBar position="static" sx={{ mb: "30px" }}>
            <Toolbar>
                <Container maxWidth={"lg"} sx={containerSx}>
                    <IconButton color="inherit">
                        <MenuIcon />
                    </IconButton>
                    <div>
                        {isLoggedIn &&(
                            <>
                                <span>{login}</span>
                                <NavButton onClick={logoutHandler}>Sign out</NavButton>
                            </>
                        ) }
                        <NavButton background={theme.palette.primary.dark}>Faq</NavButton>
                        <Switch color={"default"} onChange={changeMode} />
                    </div>
                </Container>
            </Toolbar>
            { status === "loading" && <LinearProgress/>}
        </AppBar>
    )
}

import "./App.module.css"
import CssBaseline from "@mui/material/CssBaseline"
import {ThemeProvider} from "@mui/material/styles"
import {selectThemeMode} from "./appSlice.ts";
import {useAppDispatch, useAppSelector} from "../common/hooks";
import {getTheme} from "../common/theme";
import {ErrorSnackbar, Header} from "../common/components";
import {Routing} from "../common/routing";
import {useEffect, useState} from "react";
import CircularProgress from "@mui/material/CircularProgress"
import styles from "./App.module.css"
import {initializeAppTC} from "../features/auth/model/authSlice.ts";


export const App = () => {
    const [isInitialized, setIsInitialized] = useState(false)
    const themeMode = useAppSelector(selectThemeMode)
    const dispatch = useAppDispatch()
    const theme = getTheme(themeMode)

    useEffect(() => {
        dispatch(initializeAppTC()).finally(() => {
            setIsInitialized(true)
        })
    }, [])

    if (!isInitialized) {
        return (
            <div className={styles.circularProgressContainer}>
                <CircularProgress size={150} thickness={3} />
            </div>
        )
    }
    return (
        <ThemeProvider theme={theme}>
            <div className={"styles.app"}>
                <CssBaseline />
                <Header />
                <Routing/>
                <ErrorSnackbar/>
            </div>
        </ThemeProvider>
    )
}




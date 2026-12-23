import { createSlice } from "@reduxjs/toolkit"
import {RequestStatus} from "../common/types";

export const appSlice = createSlice({
    name: 'app',
    initialState: {
        themeMode: "dark" as ThemeMode,
        status: "idle" as RequestStatus,
        error: null as string | null,
        isLoggedIn: false,
        login: null as string | null
    },
    selectors: {
        selectThemeMode:  (state) =>  state.themeMode,
        selectStatus:  (state) =>  state.status,
        selectError:  (state) =>  state.error,
        selectIsLoggedIn: (state) => state.isLoggedIn,
        userLogin: (state) => state.login,

    },
    reducers: (create) => {
        return {
            changeThemeModeAC: create.reducer<{ themeMode: ThemeMode }>((state, action) => {
                state.themeMode = action.payload.themeMode
            }),
            setAppStatusAC: create.reducer<{ status: RequestStatus }>((state, action) => {
                state.status = action.payload.status
            }),
            setAppErrorAC: create.reducer<{ error:  string | null }>((state, action) => {
                state.error = action.payload.error
            }),
            setIsLoggedInAC: create.reducer<{ isLoggedIn:  boolean, login: string }>((state, action) => {
                state.isLoggedIn = action.payload.isLoggedIn
                state.login = action.payload.login
            }),
            setIsLoginAC: create.reducer<{ login: string }>((state, action) => {
                state.login = action.payload.login
            })
        }
    }
})

export const {changeThemeModeAC, setAppStatusAC, setAppErrorAC, setIsLoggedInAC, setIsLoginAC} = appSlice.actions
export const {selectThemeMode, selectStatus, selectError, selectIsLoggedIn, userLogin} = appSlice.selectors
export const appReducer = appSlice.reducer


export type ThemeMode = "dark" | "light"

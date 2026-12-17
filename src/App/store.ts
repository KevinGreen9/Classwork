import {todolistsReducer, todolistsSlice} from "../features/todolists/model/todolistsSlice.ts";
import {tasksReducer, tasksSlice} from "../features/todolists/model/tasksSlice.ts";
import {configureStore} from "@reduxjs/toolkit";
import {appReducer, appSlice} from "./appSlice.ts";
import {authReducer, authSlice} from "../features/auth/model/authSlice.ts";

export const store = configureStore({
  reducer:  {
      [tasksSlice.name]: tasksReducer,
      [todolistsSlice.name]: todolistsReducer,
      [appSlice.name]: appReducer,
      [authSlice.name]: authReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

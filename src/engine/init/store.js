import {combineReducers, configureStore} from "@reduxjs/toolkit";
import smileReducer from "./../core/smile/smileSlice.js";
import timeReducer from "./../core/time/timeSlice.js";
import todoSlice from "./../core/todo/todoSlice.js";
import timerSlice from "../core/timer/timerSlice.js";


const rootReducer = combineReducers({
    smiles: smileReducer,
    time: timeReducer,
    todo: todoSlice,
    timer: timerSlice
});

export const store = configureStore({
    reducer: rootReducer
});
import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    milliseconds: 0,
    seconds: 0,
    minutes: 0,
    hours: 0
}

export const timerSlice = createSlice({
    name: 'timer',
    initialState: {
        timer: initialState,
        result: [],
    },
    reducers: {
        setTime: (state, action) => {
            state.timer = {
                ...state.timer,
                ...action.payload
            };
        },
        resetTime: (state) => {
            state.timer = initialState;
        },
        saveResult: (state) => {
            state.result.push({...state.timer});
        }
    }
});

export const { setTime, resetTime, saveResult } = timerSlice.actions;

export default timerSlice.reducer;
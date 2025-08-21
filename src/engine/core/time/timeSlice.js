import {createSlice} from "@reduxjs/toolkit";

export const initialState = {
    hours: 0,
    minutes: 0,
    seconds: 0,
}
export const timeSlice = createSlice({
    name: 'time',
    initialState,
    reducers: {
        setTime: (state, action) => {
            return {
                ...state,
                ...action.payload
            }
        },
        resetTime: () => initialState
    }
});

export const { setTime, resetTime } = timeSlice.actions;
export default timeSlice.reducer;
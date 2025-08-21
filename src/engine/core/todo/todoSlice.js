import {createSlice} from "@reduxjs/toolkit";

export const sliceTodo = createSlice({
    name: "todo",
    initialState: {
        todo: [],
        editTodo : null,
    },
    reducers: {
        setTodo: (state, action) => {
            state.todo = action.payload;
        },
        addTodo: (state, action) => {
            state.todo.unshift(action.payload);
        },
        removeTodo: (state, action) => {
            state.todo = state.todo.filter((todo) => todo.id !== action.payload);
        },
        updateTodoState: (state, action) => {
            const mappedTodos = state.todo.
            map((todo) =>
                todo.id === action.payload.id
                    ? { ...todo, ...action.payload.data }
                    : todo
            );
            state.todo = mappedTodos.sort((a, b) => a.isFulFilled - b.isFulFilled);
        },
        clearTodos: (state) => {
            state.todo = []
        },
        setEditTodo: (state, action) => {
            state.editTodo = action.payload;
        },
        cancelEdit: (state) => {
            state.editTodo = null;
        }
    }
});
export const {
    setTodo,
    addTodo,
    removeTodo,
    updateTodoState,
    clearTodos,
    setEditTodo,
    cancelEdit
} = sliceTodo.actions;

export default sliceTodo.reducer;
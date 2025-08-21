import {addTodo, cancelEdit, clearTodos, removeTodo, setTodo, updateTodoState} from "../../core/todo/todoSlice.js";
import {createTodo, deleteTodo, getTodos, updateTodo} from "../../../helpers/todo/api/API.jsx";
import {v4 as uuidv4} from "uuid";

export const fetchTodosThunk = () => async (dispatch) => {
    try {
        const response = await getTodos();

        const sortedData = response.data.sort((a, b) => a.isFulFilled - b.isFulFilled);
        dispatch(setTodo(sortedData));
    } catch (error) {
        console.error(error);
    }
}

export const addTodoThunk = (text) => async (dispatch) => {
    const newTodo = {
        id: uuidv4(),
        text,
        isFulFilled: false

    }
    await createTodo(newTodo);
    dispatch(addTodo(newTodo));
}

export const deleteTodoThunk = (id) => async (dispatch, getState) => {
    if (getState().editTodo?.id === id) {
        dispatch(cancelEdit());
    }
    await deleteTodo(id);
    dispatch(removeTodo(id));
}

export const toggleTodoThunk = (todo) => async (dispatch) => {
    const updated = { ...todo, isFulFilled: !todo.isFulFilled };
    await updateTodo(todo.id, updated);
    dispatch(updateTodoState({ id: todo.id, data: updated }))
}

export const clearTodosThunk = () => async (dispatch, getState) => {
    const todos = getState().todo;
    await Promise.all(todos.map(todo => deleteTodo(todo.id)));
    dispatch(clearTodos());
}

export const saveEditThunk = (id, text) => async (dispatch) => {
    await updateTodo(id, { text });
    dispatch(updateTodoState({ id, data: { text } }))
}
import axios from "axios";

export const API_URL = 'http://localhost:3001';
axios.defaults.baseURL = API_URL;
axios.defaults.headers.common['X-Custom-Headers'] = 'foobar';
axios.defaults.headers.get['Accept'] = 'application/json';
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.headers.put['Content-Type'] = 'application/json';

export const getTodos = async () => {
    try {
        const res = await axios.get('/todos', {
            params: {
                limit: 10
            }
        });
        return res;
    } catch (error) {
        if (error.response) {
            console.log(error.response);
        } else if (error.request) {
            console.log(error.request)
        } else {
            console.log('Error: ', error.message)
        }
    }
}

export const createTodo = async (data) => {
    try {
        return await axios.post(`/todos`, data);
    } catch (error) {
        if (error.response) {
            console.log(error.response);
        } else if (error.request) {
            console.log(error.request)
        } else {
            console.log('Error: ', error.message)
        }
    }
}

export const deleteTodo = async (id) => {
    try {
        return await axios.delete(`/todos/${id}`);
    } catch (error) {
        if (error.response) {
            console.log(error.response);
        } else if (error.request) {
            console.log(error.request)
        } else {
            console.log('Error: ', error.message)
        }
    }
}

export const updateTodo = async (id, data) => {
    try {
        return await axios.patch(`/todos/${id}`, data);
    } catch (error) {
        if (error.response) {
            console.log(error.response);
        } else if (error.request) {
            console.log(error.request)
        } else {
            console.log('Error: ', error.message)
        }
    }
}


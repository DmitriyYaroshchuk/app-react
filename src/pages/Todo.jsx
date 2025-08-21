import {useDispatch, useSelector} from "react-redux";
import {useEffect, useRef} from "react";
import Header from './../components/todo/Header.jsx';
import Form from './../components/todo/form/Form.jsx';
import {Flipper} from "react-flip-toolkit";
import TodoItem from "../components/todo/TodoItem.jsx";
import Statistics from "../components/todo/Statistics.jsx";
import Button from "./../components/todo/Button.jsx";
import {clearTodosThunk, fetchTodosThunk} from "../engine/config/thunksTodo/thunks.js";
import './../assets/styles/todo.css';

function Todo() {
    const todos = useSelector(state => state.todo.todo);
    const _inputElem = useRef(null);
    const dispatch = useDispatch();


    useEffect(() => {
        dispatch(fetchTodosThunk())
    }, [dispatch]);
    return (
        <div>
            <Header/>
            <Form elem={_inputElem}/>
            <Flipper
                flipKey={todos.map((todo) => todo.id).join('')}
                spring="gentle"
                staggerConfig={{
                    default: {
                        speed: 0.5,
                        reverse: false
                    }
                }}
            >
                {
                    todos.map((todo) => <TodoItem
                        key={todo.id}
                        todo={todo}
                        elem={_inputElem}
                    />)
                }
            </Flipper>
            <Statistics/>
            <Button onClick={() => dispatch(clearTodosThunk())} cssClass="form__btn__delete"
                    text="Очистить список"/>
        </div>
    )
}
export default Todo;
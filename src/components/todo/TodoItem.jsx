import Edit from './../../assets/images/edit.svg';
import Button from "./Button.jsx";
import {Flipped} from "react-flip-toolkit";
import {useDispatch} from "react-redux";
import {deleteTodoThunk, toggleTodoThunk} from "./../../engine/config/thunksTodo/thunks.js";
import {setEditTodo} from "./../../engine/core/todo/todoSlice.js";
function TodoItem(props) {
    const { todo, elem } = props;
    console.log(todo);
    const { text, id } = todo;
    const dispatch = useDispatch();
    const handleEdit = () => {
        dispatch(setEditTodo(todo));
        elem.current.value = todo.text;

    }
    return (
        <Flipped
            flipId={todo.id}
            onAppear={(element) => {
                element.style.opacity = '';
                element.classList.add('todo-item--appear');
                requestAnimationFrame(() => {
                    element.classList.add('todo-item--appear-active');
                });
            }}
            onExit={((element, index, removeElement) => {
                element.classList.add('todo-item--exit');
                requestAnimationFrame(() => {
                    element.classList.add('todo-item--exit-active');
                });
                setTimeout(removeElement, 500)

            })}
        >
            <div className={`todo-item ${todo.isFulFilled ? 'todo-item--checked' : ''}`}>
                <div className="todo-item__description">{text}</div>
                <button
                    style={{
                    backgroundColor: 'transparent',
                    marginRight: '25px',
                    outline: 'none',
                    border: 'none',
                    cursor: 'pointer',
                }}
                    onClick={handleEdit}
                >
                    <img src={Edit} alt=""/>
                </button>
                <Button cssClass="todo-item__btn-delete" text="Удалить" onClick={() => dispatch(deleteTodoThunk(id))}/>
                <label className="todo-item__label">
                    <input
                        className="todo-item__checkbox"
                        type="checkbox"
                        checked={todo.isFulFilled}
                        onChange={() => dispatch(toggleTodoThunk(todo))}
                    />
                    <span className="todo-item__checkmark"></span>
                </label>
            </div>
        </Flipped>

    )
}

export default TodoItem;
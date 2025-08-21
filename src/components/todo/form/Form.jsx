import Button from "../Button.jsx";
import {addTodoThunk, saveEditThunk} from "../../../engine/config/thunksTodo/thunks.js";
import {useDispatch, useSelector} from "react-redux";
import {cancelEdit} from "../../../engine/core/todo/todoSlice.js";

function Form(props) {
    const { elem } = props;
    const editTodo = useSelector(state => state.editTodo)
    const dispatch = useDispatch();


    const handleAdd = (event) => {
        event.preventDefault();
        const text = elem.current.value.trim();
        if (!text) return;
        dispatch(addTodoThunk(text));
        elem.current.value = "";
    }

    const handleCancelEdit = () => {
        dispatch(cancelEdit());
        elem.current.value = '';
    }

    const handleSaveEdit = () => {
        const text = elem.current.value.trim();
        if (!text) return;
        dispatch(saveEditThunk(editTodo.id, text));
        elem.current.value = '';
    }
    return (
        <form className="form" onSubmit={handleAdd}>
            <label>
                <input
                    className="form__input"
                    type="text"
                    name="value"
                    required
                    ref={elem}
                />
            </label>
            {
                editTodo ? (
                    <>
                        <Button cssClass="form__btn-cancel" text="Отменить" onClick={handleCancelEdit}/>
                        <Button cssClass="form__btn-save" text="Сохранить" onClick={handleSaveEdit}/>
                    </>
                ) : <Button text="Добавить" type="submit"/>
            }
        </form>
    )
}
export default Form;
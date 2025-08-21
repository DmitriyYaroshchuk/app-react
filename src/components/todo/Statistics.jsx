import {useSelector} from "react-redux";

function Statistics() {
    const todos = useSelector(state => state.todo.todo);
    return (
        <div className="statistics">
            <span className="statistics__text">Всего задач / выполнено / не выполнено:</span>
            <span className="statistics__overall">{ todos.length ? todos.length : 0 }</span>
            <span className="statistics__completed">{ todos.filter(todo => todo.isFulFilled).length }</span>
            <span className="statistics__notCompleted">{ todos.filter(todo => !todo.isFulFilled).length }</span>
        </div>
    )
}
export default Statistics;
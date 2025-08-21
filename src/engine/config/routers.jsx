import Smiles from "../../pages/Smiles.jsx";
import Time from "../../pages/Time.jsx";
import Todo from "../../pages/Todo.jsx";
import Timer from "../../pages/Timer.jsx";

export  const links = {
    'smiles': '/',
    'time': '/time',
    'todo': '/todo',
    'timer': '/timer'
}

export default [
    {
        path: links.smiles,
        element: <Smiles/>
    },
    {
        path: links.time,
        element: <Time/>
    },
    {
        path: links.todo,
        element: <Todo/>
    },
    {
        path: links.timer,
        element: <Timer/>
    }
];
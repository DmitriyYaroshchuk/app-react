import SmileButton from "../components/smiles/SmileButton.jsx";
import Button from "../components/smiles/Button.jsx";
import Winner from "../components/smiles/Winner.jsx";
import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {
    defineWinner,
    handleClear,
    handleVote,
    loadSmilesThunk,
    saveStateThunk
} from "../engine/core/smile/smileSlice.js";
import {STORAGE_KEY} from "../helpers/smiles/localStorageUtils.js";
import './../assets/styles/smiles.css';

function Smiles() {
    const smiles = useSelector(state => state.smiles.smiles);
    const dispatch = useDispatch();
    const onHandleVote = (id) => {
        dispatch(handleVote(id));
        dispatch(saveStateThunk(STORAGE_KEY));
    }
    const onDefineWinner = () => {
        dispatch(defineWinner());
        dispatch(saveStateThunk(STORAGE_KEY));
    }
    const onHandleClear = () => {
        dispatch(handleClear());
        dispatch(saveStateThunk(STORAGE_KEY));
    }
    useEffect(() => {
        dispatch(loadSmilesThunk(STORAGE_KEY))
    }, [])
    return (
        <>
            <ul className="smile__list">
                {
                    smiles.map((smile) => (
                        <li className="smile__item" key={smile.id}>
                            <SmileButton
                                smile={smile}
                                onClick={() => onHandleVote(smile.id)}
                            />
                            <span className="count">{smile.count}</span>
                        </li>
                    ))
                }
            </ul>
            <div className="button__container">
                <Button cssClass="button__check-winner" text="Define winner" type="button" onClick={onDefineWinner}/>
                <Button cssClass="button__clear" text="Clear" type="button" onClick={onHandleClear}/>
            </div>
            <Winner/>
        </>
    )
}

export default Smiles;
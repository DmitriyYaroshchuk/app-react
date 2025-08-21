import {useSelector} from "react-redux";

function Winner() {
    const winner = useSelector(state => state.smiles.winner);
    return (
        <div className="winner">
            {
                winner ? (
                    <div className="winner__box animate-pop">
                        🎉 Победитель: <span className="winner__emoji">{winner.smile}</span>
                    </div>
                ) : <div className="winner__box">Пока никто не победил 😅</div>
            }
        </div>
    )
}
export default Winner;
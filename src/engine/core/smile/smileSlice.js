import {createSlice} from "@reduxjs/toolkit";
import {loadFromLS, saveToLS} from "../../../helpers/smiles/localStorageUtils.js";
import {defaultSmiles} from "../../../helpers/smiles/defaultSmiles.js";


export const loadSmilesThunk = (storageKey) => (dispatch) => {
    const data = loadFromLS(storageKey);
    dispatch(setSmiles(data));
};

export const saveStateThunk = (storageKey) => (dispatch, getState) => {
    const { smiles, winner } = getState().smiles;
    saveToLS(storageKey, { smiles, winner });
}



const initialState = {
    smiles: defaultSmiles,
    winner: null
};

export const smileSlice = createSlice({
    name: "smile",
    initialState,

    reducers: {
        setSmiles: (state, action) => {
            state.smiles = action.payload.smiles;
            state.winner = action.payload.winner;
        },
        handleVote: (state, action) => {
            state.smiles = state.smiles.map((smile) => {
                if (smile.id === action.payload) {
                    return {
                        ...smile,
                        count: smile.count + 1,
                    }
                }
                return smile;
            });
        },
        defineWinner: (state) => {
            const hasVote = state.smiles.some((smile) => smile.count > 0);
                if (!hasVote) return;
                state.winner = state.smiles.reduce((accum, smile) => smile.count > accum.count ? smile : accum, state.smiles[0]);
        },
        handleClear: (state) => {
                state.smiles = state.smiles.map((smile) => ({ ...smile, count: 0 }));
                state.winner = null;
        }
    },
});
export const { setSmiles, handleVote, defineWinner, handleClear } = smileSlice.actions;
export default smileSlice.reducer;
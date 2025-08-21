import {defaultSmiles} from "./defaultSmiles.js";

export const STORAGE_KEY = 'smileAppState';

export const loadFromLS = (storageKey) => {
    try {
        const data = localStorage.getItem(storageKey);
        if (!data) {
            return {
                smiles: defaultSmiles,
                winner: null
            }
        }
        return JSON.parse(data);
    } catch(e) {
        console.error(e.message);
    }
}

export const saveToLS = (storageKey, data) => {
    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
    } catch(e) {
        console.error(e.message);
    }
}
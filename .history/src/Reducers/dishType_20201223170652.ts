import { SET_ITEM, SET_LIST, SET_ERROR, SET_LOADING } from '../Actions/dishType';
import { DishType } from '../Entities/DishType';

interface TState {
    list: DishType[],
    item: DishType | null;
    error: string | null;
};

const defaultState = {
    list: [],
    item: null,
    error: null
};

export default function dishType(state: TState = defaultState, action: any) {
    switch (action.type) {
        case SET_LIST:
            return {
                ...state,
                list: action.list,
                isLoading: false
            };
        case SET_ERROR:
            return {
                ...state,
                error: action.error,
                isLoading: false
            };
        case SET_ITEM:
            return {
                ...state,
                item: action.item,
                isLoading: false
            };
        case SET_LOADING:
            return {
                ...state,
                isLoading: action.isLoading
            }
        default:
            return state;
    }
}

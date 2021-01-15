import { SET_ITEM, SET_LIST, SET_ERROR, SET_LOADING } from '../Actions/restaurantType';
import RestaurantType from '../Entities/RestaurantType';

interface TState {
    list: RestaurantType[],
    item: RestaurantType | null;
    error: string | null;
};

const defaultState = {
    list: [],
    item: null,
    error: null,
    current: null
};

export default function admin(state: TState = defaultState, action: any) {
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
        case SET_CURRENT:
            return {
                ...state,
                current: action.data,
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

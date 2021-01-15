import DishTypeApi from '../Api/dishType';
import { mapOneNews, mapRestaurantType } from '../Shared/mappers';
import { IDishTypeEdit } from '../Shared/interfaces';
import RestaurantType from '../Entities/RestaurantType';

export const SET_ERROR = 'SET_DISH_TYPE_ERROR';
export const SET_LIST = 'SET_DISH_TYPE_LIST';
export const SET_ITEM = 'SET_DISH_TYPE_ITEM';
export const SET_LOADING = 'SET_DISH_TYPE_LOADING';


export function create(data: IDishTypeEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await DishTypeApi.create(data);
        if (result) {
            return dispatch(getList())
        }
        return dispatch({
            type: SET_ERROR,
            error
        });

    }
}

export function edit(id: number, data: IDishTypeEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await DishTypeApi.edit(id, data);
        if (result) {
            return dispatch(getList())
        }
        return dispatch({
            type: SET_ERROR,
            error
        });

    }
}

export function getList() {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error, data } = await DishTypeApi.getList();
        if (result) {
            return dispatch({
                type: SET_LIST,
                list: mapRestaurantType(data)
            });
        }
        return dispatch({
            type: SET_ERROR,
            error
        });
    }
}

export function getOne(id: number) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error, data } = await DishTypeApi.getOne(id);
        if (result) {
            return dispatch({
                type: SET_ITEM,
                item: new RestaurantType(data.id, data.name)
            });
        }
        return dispatch({
            type: SET_ERROR,
            error
        });
    }
}

export function remove(id: number) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await DishTypeApi.remove(id);
        if (!result) {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
        dispatch(getList());
    }
}
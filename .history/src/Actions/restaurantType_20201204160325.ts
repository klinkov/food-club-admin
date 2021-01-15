import RestaurantTypeApi from './../Api/restaurantType';
import { mapOneNews, mapRestaurantType } from '../Shared/mappers';
import { IRestaurantTypeEdit } from '../Shared/interfaces';
import RestaurantType from '../Entities/RestaurantType';

export const SET_ERROR = 'SET_RESTAURANT_TYPE_ERROR';
export const SET_LIST = 'SET_RESTAURANT_TYPE_LIST';
export const SET_ITEM = 'SET_RESTAURANT_TYPE_ITEM';
export const SET_LOADING = 'SET_RESTAURANT_TYPE_LOADING';


export function create(data: IRestaurantTypeEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await RestaurantTypeApi.create(data);
        if (result) {
            return dispatch(getList())
        }
        return dispatch({
            type: SET_ERROR,
            error
        });

    }
}

export function edit(id: number, data: IRestaurantTypeEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await RestaurantTypeApi.edit(id, data);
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
        const { result, error, data } = await RestaurantTypeApi.getList();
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
        const { result, error, data } = await RestaurantTypeApi.getOne(id);
        console.log(data);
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
        const { result, error } = await RestaurantTypeApi.remove(id);
        if (!result) {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
        dispatch(getList());
    }
}
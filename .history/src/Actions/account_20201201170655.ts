import AccountApi from '../Api/account';
import Account from '../Entities/Account';
import { mapAccount } from '../Shared/mappers';
import { IManagerEdit } from '../Shared/interfaces';

export const SET_CURRENT = 'SET_CURRENT_ACCOUNT';
export const SET_LIST = 'SET_LIST_MANAGER';
export const SET_ERROR = 'SET_ERROR_MANAGER';
export const SET_LOADING = 'SET_LOADING_MANAGER';

export function getCurrent() {
    return async (dispatch: any) => {
        const { result, data, error } = await AccountApi.getCurrent();
        console.log(data);
        if (result) {
            return dispatch({
                type: SET_CURRENT,
                data: new Account(data.id, data.firstName, data.lastName, data.email)
            });
        }

    }
}

export function getList() {
    return async (dispatch: any) => {
        const { result, error, data } = await AccountApi.getList();
        if (result) {
            return dispatch({
                type: SET_LIST,
                list: mapAccount(data)
            });
        }
        else {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
    }
}

export function create(manager: IManagerEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });

        const { error, result } = await AccountApi.create(manager);
        if (result) {
            return dispatch(getList());
        }
        else {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
    }
}

export function edit(id: number, manager: IManagerEdit) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });

        const { result, error } = await AccountApi.edit(id, manager);
        if (result) {
            return dispatch(getList());
        }
        else {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
    }
}

export function logout() {

}


export function remove(id: number) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error } = await AccountApi.remove(id);
        if (!result) {
            return dispatch({
                type: SET_ERROR,
                error
            });
        }
        dispatch(getList());
    }
}
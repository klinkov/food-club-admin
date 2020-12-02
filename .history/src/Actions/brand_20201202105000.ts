import BrandApi from '../Api/brand';
import { mapAccount } from '../Shared/mappers';
import { IAdminEdit } from '../Shared/interfaces';

export const SET_CURRENT = 'SET_CURRENT_ACCOUNT';
export const SET_LIST = 'SET_LIST_BRAND';
export const SET_ERROR = 'SET_ERROR_ACCOUNT';
export const SET_LOADING = 'SET_LOADING_ACCOUNT';

export function getList() {
    return async (dispatch: any) => {
        const { result, error, data } = await BrandApi.getList();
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
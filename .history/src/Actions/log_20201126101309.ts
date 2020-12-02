import ClientAPI from './../Api/client';
import { mapClient, mapClients } from '../Shared/mappers';

export const SET_ERROR = 'SET_LOG_ERROR';
export const SET_LIST = 'SET_LOG_LIST';
export const SET_LOADING = 'SET_LOG_LOADING';


export function getList(page = 1, clientId = undefined) {
    return async (dispatch: any) => {
        dispatch({
            type: SET_LOADING,
            isLoading: true
        });
        const { result, error, data } = await ClientAPI.getList(page,clientId);
        if (result) {
            return dispatch({
                type: SET_LIST,
                pages: data.pages,
                currentPage: data.currentPage,
                data: mapClients(data.list)
            });
        }
        return dispatch({
            type: SET_ERROR,
            error
        });
    }
}

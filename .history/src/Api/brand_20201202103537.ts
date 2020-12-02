import Api from '.';
import { IRequestResponse } from './index';
import { IAdminEdit } from '../Shared/interfaces';

class Account extends Api {
    ENDPOINT = 'brand/'

    getList(): Promise<IRequestResponse> {
        return this.get(this.ENDPOINT);
    }
}

const account = new Account();

export default account;
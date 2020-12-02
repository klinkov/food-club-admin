import Api from '.';
import { IRequestResponse } from './index';
import { IAdminEdit } from '../Shared/interfaces';

class Brand extends Api {
    ENDPOINT = 'brand/'

    getList(): Promise<IRequestResponse> {
        return this.get(this.ENDPOINT);
    }
}

const brand = new Brand();

export default brand;
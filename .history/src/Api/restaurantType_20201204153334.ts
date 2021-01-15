import Api from '.';
import { IRequestResponse } from './index';
import { IRestaurantTypeEdit } from '../Shared/interfaces';

class RestaurantType extends Api {
    ENDPOINT = 'restaurant-type/'

    create(data: IRestaurantTypeEdit) {
        return this.post(this.ENDPOINT, data);
    }

    edit(id: number, data: IRestaurantTypeEdit) {
        return this.put(`${this.ENDPOINT}/${id}`, data);
    }

    remove(id: number) {
        return this.delete(`${this.ENDPOINT}/${id}`);
    }

    getList(page: number | null = null): Promise<IRequestResponse> {
        return this.get(`${this.ENDPOINT}`, {
            page
        });
    }

    getOne(id: number): Promise<IRequestResponse> {
        return this.get(`${this.ENDPOINT}/${id}`);
    }
}

const restaurantType = new RestaurantType();

export default restaurantType;
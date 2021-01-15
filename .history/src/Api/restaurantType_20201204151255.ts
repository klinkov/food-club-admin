import Api from '.';
import { IRequestResponse } from './index';
import { IRestaurantTypeEdit } from '../Shared/interfaces';

class Brand extends Api {
    ENDPOINT = 'restaurant-type/'

    create(data: IRestaurantTypeEdit) {
        return this.post(this.ENDPOINT, data);
    }

    edit(id: number, data: IRestaurantTypeEdit) {
        return this.put(`${this.ENDPOINT}/${id}`, data);
    }

    uploadImage(id: number, file: any) {
        var formData = new FormData();
        formData.append("file", file);
        return this.patchMultipart(`${this.ENDPOINT}/image/${id}`, formData);
    }

    remove(id: number) {
        return this.delete(`${this.ENDPOINT}/${id}`);
    }

    getList(page: number | null = null): Promise<IRequestResponse> {
        return this.get(`${this.ENDPOINT}`, {
            page
        });
    }

    getById(id: number): Promise<IRequestResponse> {
        return this.get(`${this.ENDPOINT}/${id}`);
    }

    getListByStoreObject(carsStoreObjectId: number) {
        return this.get(`${this.ENDPOINT}`, { carsStoreObjectId });
    }
}

const brand = new Brand();

export default brand;
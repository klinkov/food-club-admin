import { BaseEntity } from "./BaseEntity";

export default class RestaurantType extends BaseEntity {

    constructor(id: number, private name: string) {
        super(id);
    }

    getName(): string {
        return this.name;
    }
}
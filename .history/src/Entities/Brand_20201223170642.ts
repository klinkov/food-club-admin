import { BaseEntity } from "./BaseEntity";

export default class Brand extends BaseEntity {

    constructor(id: number, public name: string) {
        super(id);
    }

    getName(): string {
        return this.name;
    }
}
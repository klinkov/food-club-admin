import { BaseEntity } from "./BaseEntity";
import { IDishType } from "../Shared/interfaces";

interface IDishTypeConstructor extends IDishType {
    id: number;
}

export default class DishType extends BaseEntity {
    name: string;
    brandId: number;

    constructor({ id, name, brandId }: IDishTypeConstructor) {
        super(id);
        this.name = name;
        this.brandId = brandId;
    }
}
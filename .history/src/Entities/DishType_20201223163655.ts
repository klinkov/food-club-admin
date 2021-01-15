import { BaseEntity } from "./BaseEntity";
import { IDishTypeEdit } from "../Shared/interfaces";

interface IDishTypeConstructor extends IDishType {
    id: number;
}

export default class DishType extends BaseEntity {

    constructor(id: number, private name: string) {
        super(id);
    }

    getName(): string {
        return this.name;
    }
}
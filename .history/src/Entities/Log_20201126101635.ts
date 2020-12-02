import { BaseEntity } from "./BaseEntity";
import { LOG_TYPE } from "../Shared/const";

export class Log extends BaseEntity {

    constructor(id: number, public clientId: number, private type: LOG_TYPE, 
        public message: string, private createdAt: Date) {
        super(id);
    }
}
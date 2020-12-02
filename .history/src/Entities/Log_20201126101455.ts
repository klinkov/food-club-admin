import { BaseEntity } from "./BaseEntity";
import { LOG_TYPE } from "../Shared/const";

export class Log extends BaseEntity {

    constructor(id: number, clientId: number, type: LOG_TYPE, message: string, createdAt)
}
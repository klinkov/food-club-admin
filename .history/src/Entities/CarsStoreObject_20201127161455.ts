import { BaseEntity } from "./BaseEntity";

interface IConstructor {
    id: number;
    title: string;
    link?: string;
    imageSrc?: string;
    phone?: string;
    address?: string;
    openAt?: string;
    closeAt?: string;
    isDealer?: boolean;
    isHaveRepairStation?: boolean;
    isHaveTradeIn?: boolean;
    isHaveTestDrive?: boolean;
    isHaveNewAuto?: boolean;
    isHaveCommission?: boolean
    chatChannelId?: number | null;
}

export default class CarsStoreObject extends BaseEntity {
    public title: string;
    public link: string | undefined;
    public imageSrc: string | undefined;
    public phone: string | undefined;
    public address: string | undefined;
    public openAt: string | undefined;
    public closeAt: string | undefined;
    public isDealer: boolean | undefined;
    public isHaveRepairStation: boolean | undefined;
    public isHaveTradeIn: boolean | undefined;
    public isHaveTestDrive: boolean | undefined;
    public isHaveNewAuto: boolean | undefined;
    public isHaveCommission: boolean | undefined;
    public chatChannelId: number | null;

    constructor({ id, address, imageSrc, isHaveNewAuto, isHaveRepairStation, isHaveTradeIn,
        isHaveTestDrive, isDealer, isHaveCommission, chatChannelId = null, link, title, phone, closeAt, openAt }: IConstructor) {
        super(id);
        this.title = title;
        this.address = address;
        this.imageSrc = imageSrc;
        this.isHaveNewAuto = isHaveNewAuto;
        this.isHaveRepairStation = isHaveRepairStation;
        this.isHaveTradeIn = isHaveTradeIn;
        this.isHaveTestDrive = isHaveTestDrive;
        this.isDealer = isDealer;
        this.chatChannelId = chatChannelId;
        this.isHaveCommission = isHaveCommission;
        this.phone = phone;
        this.link = link;
        this.closeAt = closeAt;
        this.openAt = openAt;
    }
}
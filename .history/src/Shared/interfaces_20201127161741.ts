export interface INewsEdit {
    title: string;
    body: string;
    categoryId: number;
    sourceId: number;
    isVisible: boolean;
    image: any;
    endAt: Date;
    carsStoreObjectId: number | null;
}

export interface IManagerEdit {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export interface IStoreObjectEdit {
    chatChannelId: number;
    isHaveRepairStation: boolean;
    isHaveTradeIn: boolean;
    isHaveTestDrive: boolean;
    isHaveNewAuto: boolean;
    isHaveCommission: boolean
}
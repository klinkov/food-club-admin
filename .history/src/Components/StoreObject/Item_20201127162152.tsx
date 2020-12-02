import React from 'react';
import Loading from '../Loading';
import CarsStoreObject from '../../Entities/CarsStoreObject';
import { IStoreObjectEdit } from '../../Shared/interfaces';

interface IState {
    isHaveRepairStation: boolean;
    isHaveTradeIn: boolean;
    isHaveTestDrive: boolean;
    isHaveNewAuto: boolean;
    isHaveCommission: boolean;
    chatChannelId: number | null;
}

interface IProps {
    item: CarsStoreObject;
    error: number;
    onSubmit: (data: IStoreObjectEdit) => void;
    isLoading: boolean;
}

export default class ItemStoreObject extends React.Component<IProps, IState> {

    constructor(props: IProps) {
        super(props);
        this.state = {
            chatChannelId: props.item.chatChannelId,
            isHaveRepairStation: !!props.item.isHaveRepairStation,
            isHaveTradeIn: !!props.item.isHaveTradeIn,
            isHaveTestDrive: !!props.item.isHaveTestDrive,
            isHaveNewAuto: !!props.item.isHaveNewAuto,
            isHaveCommission: !!props.item.isHaveCommission,
        }
    }

    handleChangeChannelId = (event: any) => {
        const target = event.target;
        this.setState({
            chatChannelId: target.value
        })
    }

    handleChangeHaveRepairStation = (event: any) => {
        this.setState({
            isHaveRepairStation: !this.state.isHaveRepairStation
        })
    }

    handleChangeHaveTradeIn = (event: any) => {
        const target = event.target;
        this.setState({
            isHaveTradeIn: !this.state.isHaveTradeIn
        })
    }

    handleChangeHaveTestDrive = (event: any) => {
        this.setState({
            isHaveTestDrive: !this.state.isHaveTestDrive
        })
    }

    handleChangeHaveNewAuto = (event: any) => {
        this.setState({
            isHaveNewAuto: !this.state.isHaveNewAuto
        })
    }

    handleChangeCommission = (event: any) => {
        this.setState({
            isHaveCommission: !this.state.            isHaveCommission: !this.state.isHaveNewAuto

        })
    }

    onSubmit = () => {
        this.props.onSubmit({
            chatChannelId: Number(this.state.chatChannelId),
            isHaveNewAuto: this.state.isHaveNewAuto,
            isHaveRepairStation: this.state.isHaveRepairStation,
            isHaveTradeIn: this.state.isHaveTradeIn,
            isHaveTestDrive: this.state.isHaveTestDrive,
            isHaveCommission: this.state.isHaveCommission,
        });
    }

    render() {
        const { isLoading, item, error } = this.props;
        if (isLoading || !item) {
            return <Loading />;
        }
        else {
            return (<div className="row">
                <div className="col-md-12">
                    <div className="tile">
                        <div className="row">
                            {item.imageSrc ?
                                <div className="app-sidebar__user">
                                    <img className="app-sidebar__user-avatar" src={String(item.imageSrc)} alt="User Image" />
                                </div> : null}
                            <div className="col-12 table-responsive">
                                <table className="table table-striped">
                                    <tbody>
                                        <tr>
                                            <td>Id</td>
                                            <td>{item.getId()}</td>
                                        </tr>
                                        <tr>
                                            <td>Название</td>
                                            <td>{item.title}</td>
                                        </tr>
                                        <tr>
                                            <td>Сайт</td>
                                            <td>{item.link}</td>
                                        </tr>
                                        <tr>
                                            <td>Номер телефона</td>
                                            <td>{item.phone}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-lg-6">
                                <p>{error}</p>
                                <form>
                                    <div className="form-group">
                                        <label htmlFor="exampleInputEmail1">Id канала в чате</label>
                                        <input
                                            className="form-control"
                                            name="chatChannelId"
                                            value={this.state.chatChannelId ? this.state.chatChannelId : ''}
                                            id="exampleInputEmail1"
                                            type="text"
                                            onChange={this.handleChangeChannelId}
                                            placeholder="Введите id канала" />
                                    </div>
                                    <div className="form-check">
                                        <label className="form-check-label">
                                            <input
                                                checked={this.state.isHaveRepairStation}
                                                onChange={this.handleChangeHaveRepairStation}
                                                className="form-check-input"
                                                type="checkbox" />СТО
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <label className="form-check-label">
                                            <input
                                                checked={this.state.isHaveNewAuto}
                                                onChange={this.handleChangeHaveNewAuto}
                                                className="form-check-input"
                                                type="checkbox" />Продажа авто
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <label className="form-check-label">
                                            <input
                                                onChange={this.handleChangeHaveTradeIn}
                                                checked={this.state.isHaveTradeIn}
                                                className="form-check-input"
                                                type="checkbox" />Trade in
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <label className="form-check-label">
                                            <input
                                                onChange={this.handleChangeHaveTestDrive}
                                                checked={this.state.isHaveTestDrive}
                                                className="form-check-input"
                                                type="checkbox" />Тест драйв
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <label className="form-check-label">
                                            <input
                                                onChange={this.handleChangeCommission}
                                                checked={this.state.isHaveCommission}
                                                className="form-check-input"
                                                type="checkbox" />Выкуп, комиссия
                                        </label>
                                    </div>
                                </form>
                                <div className="tile-footer">
                                    <button
                                        onClick={this.onSubmit}
                                        className="btn btn-primary"
                                        type="submit">Сохранить</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            )
        }
    }
}
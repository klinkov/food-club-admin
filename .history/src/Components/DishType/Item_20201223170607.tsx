import React from 'react';
import { ERROR_MESSAGES } from '../../Shared/errors';
import { IRestaurantTypeEdit } from '../../Shared/interfaces';
import { DishType } from '../../Entities/DishType';
import Brand from '../../Entities/Brand';

interface IState {
    name: string;
    brandId: number;
}

interface IProps {
    dishType?: DishType;
    brandList: Brand[];
    error: number | null;
    onSubmit: (data: IRestaurantTypeEdit) => void;
}

export default class DishTypeItem extends React.Component<IProps, IState> {

    constructor(props: IProps) {
        super(props);
        let state = {
            name: '',
            brandId: 0
        }
        if (props.dishType) {
            state = {
                name: props.dishType.name,
                brandId: props.dishType.brandId
            }
        }
        this.state = state;
    }

    handleChangeName = (event: any) => {
        const target = event.target;
        this.setState({
            name: target.value
        });
    }

    handleChangeBrand = (event: any) => {
        const brandId = Number(event.target.value);
        this.setState({
            brandId
        });
    }

    onSubmit = () => {
        this.props.onSubmit(this.state);
    }

    render() {
        const { error } = this.props;
        return (<div className="row">
            <div className="col-md-12">
                <div className="tile">
                    <div className="row">
                        <div className="col-lg-6">
                            {error ?
                                <p>{ERROR_MESSAGES[error]}</p> : null}
                            <form>
                                <div className="form-group">
                                    <label htmlFor="exampleInputEmail1">Имя</label>
                                    <input
                                        className="form-control"
                                        name="title"
                                        value={this.state.name}
                                        id="exampleInputEmail1"
                                        type="text"
                                        onChange={this.handleChangeName}
                                        placeholder="Введите имя" />
                                </div>
                                <div className="form-group">
                                    <label html-for="exampleSelect1">Бренд</label>
                                    <select onChange={this.handleChange} className="form-control" id="exampleSelect1">
                                        <option value={0} selected={this.state.brandId == 0}>Глобально</option>
                                        {this.props.dishTypeList.map(
                                            (dT: DishType) => <option selected={this.state.typeId == dT.getId()} value={dT.getId()}>{dT.name}</option>)}
                                    </select>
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

import React from 'react';
import Loading from '../Loading';
import { ERROR_MESSAGES } from '../../Shared/errors';
import { IRestaurantTypeEdit } from '../../Shared/interfaces';
import { removeEmptyObjectValues } from '../../Shared/utils';
import RestaurantType from '../../Entities/RestaurantType';

interface IState {
    name: string;
}

interface IProps {
    restaurantType?: RestaurantType;
    error: number | null;
    onSubmit: (data: IRestaurantTypeEdit) => void;
    isLoading: boolean;
}

export default class AdminItem extends React.Component<IProps, IState> {

    constructor(props: IProps) {
        super(props);
        let name = '';
        if (props.restaurantType?.getName()) {
            name = props.restaurantType.getName()
        }
        this.state = {
            name
        }
    }

    handleChangeName = (event: any) => {
        const target = event.target;
        this.setState({
            name: target.value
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
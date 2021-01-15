import React from 'react';
import { Link } from 'react-router-dom';
import Loading from '../Loading';
import Account from '../../Entities/Account';
import Routes from '../../Shared/routes';
import RestaurantType from '../../Entities/RestaurantType';
import { DishType } from '../../Entities/DishType';


interface IProps {
    list: DishType[];
    error: string;
    onRemove: (dId: number) => void;
    onAdd: () => void;
}

export default class RestaurantTypeList extends React.Component<IProps> {

    onAdd = () => {
        this.props.onAdd();
    }

    renderItem = (item: RestaurantType) => {
        return (
            <tr>
                <td>{item.getId()}</td>
                <td>{item.getName()}</td>
                <td>
                    <Link to={`${Routes.RESTAURANT_TYPE_EDIT}${item.getId()}`}>Редактировать</Link><br />
                    <a href="#" onClick={() => this.props.onRemove(item.getId())}>Удалить</a>
                </td>
            </tr>
        )
    }


    render() {
        return (
            <>

                <div className="app-title">
                    <div>
                        <h1><i className="fa fa-th-list"></i> Типы ресторанов</h1>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-8">
                        <div className="tile">
                            <button
                                onClick={this.onAdd}
                                className="btn btn-primary"
                                type="submit">Добавить тип ресторана</button>
                            <br />
                            <br />
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Имя</th>
                                        <th>Действия</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {this.props.list.map(this.renderItem)}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}

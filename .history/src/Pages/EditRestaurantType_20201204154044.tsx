import React from 'react';
import { connect } from 'react-redux';
import { edit, getOne } from '../Actions/restaurantType';
import EditRestaurantTypeView from '../Components/RestaurantType/Item';
import { IRestaurantTypeEdit } from '../Shared/interfaces';
import RestaurantType from '../Entities/RestaurantType';
import Loading from '../Components/Loading';
import Routes from '../Shared/routes';
import CarsStoreObject from '../Entities/CarsStoreObject';


interface IProps {
    isLoading: boolean;
    error: number;
    item: RestaurantType;
    edit: (id: number, data: IRestaurantTypeEdit) => void;
    getOne: (id: number) => void;
    history: any;
    match: any;
}

interface IState {
    error: number;
}


class EditRestaurantTypePage extends React.Component<IProps, IState> {

    async componentDidMount() {
        const id = this.props.match.params.restaurantTypeId;
        await this.props.getOne(id);
        if (!this.props.item) {
            this.props.history.push(Routes.RESTAURANT_TYPE_LIST);
        }
    }

    onSubmit = async (data: IRestaurantTypeEdit) => {
        await this.props.edit(this.props.item.getId(), data);
        if (!this.props.error) {
            this.props.history.push(Routes.RESTAURANT_TYPE_LIST)
        }
    }

    render() {
    
        if (!this.props.item || (this.props.isCategoryLoading && this.props.isSourceLoading)) {
            return <Loading />;
        }
        return (
            <EditRestaurantTypeView
                restaurantType={this.props.item}
                error={this.props.error}
                onSubmit={this.onSubmit}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        edit: (id: number, data: IRestaurantTypeEdit) => dispatch(edit(id, data)),
        getOne: (id: number) => dispatch(getOne(id)),
    };
}

const mapStateToProps = (state: any) => {
    return {
        item: state.restaurantType.item,
        isLoading: state.restaurantType.isLoading,
        error: state.restaurantType.error
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(EditRestaurantTypePage);

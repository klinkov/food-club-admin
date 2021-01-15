import React from 'react';
import { connect } from 'react-redux';
import { create } from '../Actions/restaurantType';
import Loading from '../Components/Loading';
import AddRestaurantType from '../Components/RestaurantType/Item';
import Routes from '../Shared/routes';
import { IRestaurantTypeEdit } from '../Shared/interfaces';
import { FILL_PARAMS_ERROR } from '../Shared/errors';


interface IProps {
    isLoading: boolean;
    error: number;
    create: (data: IRestaurantTypeEdit) => void;
    history: any;
}

interface IState {
    error: number | null;
}

class AddRestaurantTypePage extends React.Component<IProps, IState> {

    state = {
        error: null
    }

    onSubmit = async (data: IRestaurantTypeEdit) => {
        if (!data.name) {
            this.setState({
                error: FILL_PARAMS_ERROR
            });
        }
        else {
            await this.props.create(data);
            if (!this.props.error) {
                this.props.history.push(Routes.RESTAURANT_TYPE)
            }
        }
    }

    render() {
        if (this.props.isLoading) {
            return <Loading />;
        }
        return (
            <AddRestaurantType
                error={this.props.error || this.state.error}
                isLoading={this.props.isLoading}
                onSubmit={this.onSubmit}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        create: (data: IRestaurantTypeEdit) => dispatch(create(data)),
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.restaurantType.isLoading,
        error: state.restaurantType.error
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(AddRestaurantTypePage);

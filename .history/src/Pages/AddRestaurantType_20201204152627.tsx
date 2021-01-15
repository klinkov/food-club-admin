import React from 'react';
import { connect } from 'react-redux';
import { create } from '../Actions/restaurantType';
import AddRestaurantType from '../Components/RestaurantType/Item';
import Routes from '../Shared/routes';
import { IRestaurantTypeEdit } from '../Shared/interfaces';
import { isEmailValid } from '../Shared/utils';
import { EMAIL_IS_INVALID, FILL_PARAMS_ERROR } from '../Shared/errors';


interface IProps {
    isLoading: boolean;
    error: number;
    create: (data: IRestaurantTypeEdit) => void;
    history: any;
}

interface IState {
    error: number | null;
}

class AddAdminPage extends React.Component<IProps, IState> {

    state = {
        error: null
    }

    onSubmit = async (data: IAdminEdit) => {
        if (!data.firstName || !data.lastName || !data.email) {
            this.setState({
                error: FILL_PARAMS_ERROR
            });
        }
        else if (!isEmailValid(data.email)) {
            this.setState({
                error: EMAIL_IS_INVALID
            });
        }
        else {
            await this.props.create(data);
            if (!this.props.error) {
                this.props.history.push(Routes.ADMIN_LIST)
            }
        }
    }

    render() {
        return (
            <AddNewsView
                error={this.props.error || this.state.error}
                isLoading={this.props.isLoading}
                onSubmit={this.onSubmit}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        create: (data: IAdminEdit) => dispatch(create(data)),
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.admin.isLoading,
        error: state.admin.error
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(AddAdminPage);

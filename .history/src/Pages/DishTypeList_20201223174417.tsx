import React from 'react';
import { connect } from 'react-redux';
import { getList, remove } from '../Actions/dishType';
import DishTypeList from '../Components/DishType/List';
import Loading from '../Components/Loading';
import Routes from '../Shared/routes';
import { DishType } from '../Entities/DishType';

interface IProps {
    isLoading: boolean;
    error: string;
    list: DishType[];
    getList: () => void;
    remove: (nId: number) => void;
    history: any;
}

interface IState {
    isLoading: boolean;
    isLogin: boolean;
}

class RestaurantTypeListPage extends React.Component<IProps, IState> {

    async componentDidMount() {
        await this.props.getList();
        this.setState({
            isLoading: false
        });
    }

    onRemove = async (nId: number) => {
        await this.props.remove(nId);
        this.props.history.goBack();
    }

    onAdd = () => {
        this.props.history.push(Routes.DISH_TYPE_CREATE);
    }

    render() {
        const { error, isLoading, list } = this.props;
        if(isLoading){
            return <Loading />;
        }
        return (
            <DishTypeList
                error={error}
                list={list}
                onAdd={this.onAdd}
                onRemove={this.onRemove}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        getList: () => dispatch(getList()),
        remove: (nId: number) => dispatch(remove(nId))
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.dishType.isLoading,
        list: state.dishType.list,
        error: state.dishType.error
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(RestaurantTypeListPage);

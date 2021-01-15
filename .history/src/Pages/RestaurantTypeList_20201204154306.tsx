import React from 'react';
import { connect } from 'react-redux';
import { getList, remove } from '../Actions/restaurantType';
import RestaurantTypeList from '../Components/RestaurantType/List';
import Routes from '../Shared/routes';
import RestaurantType from '../Entities/RestaurantType';

interface IProps {
    isLoading: boolean;
    error: string;
    list: News[];
    getNews: (page?: number) => void;
    remove: (nId: number) => void;
    currentPage: number;
    pages: number;
    history: any;
}

interface IState {
    isLoading: boolean;
    isLogin: boolean;
}

class NewsListPage extends React.Component<IProps, IState> {

    async componentDidMount() {
        await this.props.getNews();
    }

    onRemove = async (nId: number) => {
        await this.props.remove(nId);
        this.props.history.goBack();
    }

    onAdd = () => {
        this.props.history.push(Routes.NEWS_CREATE);
    }

    render() {
        const { error, isLoading, list } = this.props;
        return (
            <RestaurantTypeList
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
        getList: (page?: number) => dispatch(getList()),
        remove: (nId: number) => dispatch(remove(nId))
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.restaurantType.isLoading,
        list: state.restaurantType.list,
        error: state.restaurantType.error
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(NewsListPage);

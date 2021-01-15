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
    isSourceLoading: boolean;
    isCategoryLoading: boolean;
    error: number;
    item: RestaurantType;
    edit: (id: number, data: IRestaurantTypeEdit) => void;
    newsSourceList: NewsSource[];
    newsCategoryList: NewsCategory[];
    carsStoreObjectList: CarsStoreObject[];
    getStoreObjects: () => void;
    getNewsById: (id: number) => void;
    getNewsSource: () => void;
    getNewsCategory: () => void;
    history: any;
    match: any;
}

interface IState {
    error: number;
}


class EditRestaurantTypePage extends React.Component<IProps, IState> {

    async componentDidMount() {
        if (!this.props.newsCategoryList.length) {
            await this.props.getNewsCategory();
        }
        if (!this.props.newsSourceList.length) {
            await this.props.getNewsSource();
        }
        if (!this.props.carsStoreObjectList.length) {
            await this.props.getStoreObjects();
        }
        const id = this.props.match.params.newsId;
        await this.props.getNewsById(id);
        if (!this.props.item) {
            this.props.history.push(Routes.NEWS_LIST);
        }
    }

    onSubmit = async (data: IRestaurantTypeEdit) => {
        await this.props.edit(this.props.item.getId(), data);
        if (!this.props.error) {
            this.props.history.push(Routes.RESTAURANT_TYPE)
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
                carsStoreObjectList={this.props.carsStoreObjectList}
                categoryList={this.props.newsCategoryList}
                sourceList={this.props.newsSourceList}
                isLoading={this.props.isLoading}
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

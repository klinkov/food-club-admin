import React from 'react';
import { connect } from 'react-redux';
import { edit, getOne } from '../Actions/dishType';
import { getList as getBrandList } from '../Actions/brand';
import Loading from '../Components/Loading';
import EditDishTypeView from '../Components/DishType/Item';
import Routes from '../Shared/routes';
import { IDishType } from '../Shared/interfaces';
import { FILL_PARAMS_ERROR } from '../Shared/errors';
import Brand from '../Entities/Brand';
import { DishType } from '../Entities/DishType';


interface IProps {
    isLoading: boolean;
    error: number;
    brandList: Brand[];
    dishTypeList: DishType[];
    dishTypeItem: DishType;
    getOneDishType: (dId: number) => void;
    getBrandList: () => void;
    edit: (id: number, data: IDishType) => void;
    history: any;
    match: any;
}

interface IState {
    error: number | null;
    isLoading: boolean;
}

class EditDishTypePage extends React.Component<IProps, IState> {
    dishTypeId: number | undefined;
    dishType: DishType | undefined;

    state = {
        error: null,
        isLoading: true
    }

    async componentDidMount() {
        this.dishTypeId = this.props.match.params.dishTypeId;
        console.log('sdsd ', this.dishTypeId, this.props.dishTypeList.length);
        if (!this.dishTypeId) {
            return this.props.history.push(Routes.NOT_FOUND);
        }
        if (!this.props.brandList.length) {
            await this.props.getBrandList();
        }
        if (this.props.dishTypeList.length) {
            this.dishType = this.props.dishTypeList.find((d: DishType) => d.getId() == this.dishTypeId);
        }
        if (!this.dishType) {
            await this.props.getOneDishType(this.dishTypeId);
            if (this.props.dishTypeItem) {
                this.dishType = this.props.dishTypeItem;
            }
        }
        if (!this.dishType) {
            return this.props.history.push(Routes.NOT_FOUND);
        }
        this.setState({
            isLoading: false
        });
    }

    onSubmit = async (data: IDishType) => {
        if (!data.name) {
            this.setState({
                error: FILL_PARAMS_ERROR
            });
        }
        else {
            if (this.dishTypeId) {
                await this.props.edit(this.dishTypeId, data);
                if (!this.props.error) {
                    this.props.history.push(Routes.DISH_TYPE_LIST)
                }
            }
        }
    }

    render() {
        if (this.state.isLoading) {
            return <Loading />;
        }
        return (
            <EditDishTypeView
                dishType={this.dishType}
                brandList={this.props.brandList}
                error={this.props.error}
                onSubmit={this.onSubmit}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        edit: (id: number, data: IDishType) => dispatch(edit(id, data)),
        getOneDishType: (dtId: number) => dispatch(getOne(dtId)),
        getBrandList: () => dispatch(getBrandList())
    };
}

const mapStateToProps = (state: any) => {
    return {
        brandList: state.brand.list,
        isLoading: state.dishType.isLoading,
        dishTypeList: state.dishType.list,
        error: state.dishType.error,
        dishTypeItem: state.dishType.item
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(EditDishTypePage);

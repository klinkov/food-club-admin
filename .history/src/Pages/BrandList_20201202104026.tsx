import React from 'react';
import { connect } from 'react-redux';
import { getList, remove } from '../Actions/account';
import AdminListView from '../Components/Admin/List';
import Admin from '../Entities/Account';
import Routes from '../Shared/routes';

interface IProps {
    isLoading: boolean;
    error: string;
    list: Admin[];
    getList: () => void;
    remove: (mId: number) => void;
    history: any;
}

interface IState {
    isLoading: boolean;
    isLogin: boolean;
}

class AdminListPage extends React.Component<IProps, IState> {

    async componentDidMount() {
        if (!this.props.list.length) {
            await this.props.getList();
        }
    }

    onRemove = async (nId: number) => {
        await this.props.remove(nId);
        await this.props.getList();
        this.props.history.goBack();
    }

    onAdd = () => {
        this.props.history.push(Routes.ADMIN_CREATE);
    }

    render() {
        const { error, isLoading, list } = this.props;
        return (
            <AdminListView
                add={this.onAdd}
                remove={this.onRemove}
                error={error}
                isLoading={isLoading}
                list={list}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        getList: () => dispatch(getList()),
        remove: (mId: number) => dispatch(remove(mId))
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.admin.isLoading,
        list: state.admin.list,
        error: state.admin.error,
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(AdminListPage);

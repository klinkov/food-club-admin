import React from 'react';
import { connect } from 'react-redux';
import { getList } from '../Actions/log';
import { Log } from '../Entities/Log';
import LogListView from '../Components/Log/List';
import Routes from '../Shared/routes';


interface IProps {
    isLoading: boolean;
    error: string;
    list: Log[];
    getList: (page?: number) => void;
    remove: (nId: number) => void;
    currentPage: number;
    pages: number;
    history: any;
    match: any;
}

interface IState {
    isLoading: boolean;
    isLogin: boolean;
}

class LogListPage extends React.Component<IProps, IState> {
    clientId: number;

    constructor(props: IProps) {
        super(props);
        this.clientId = props.match.params.clientId;
    }

    async componentDidMount() {
        await this.props.getList();
    }

    onRemove = async (nId: number) => {
        await this.props.remove(nId);
        this.props.history.goBack();
    }

    onAdd = () => {
        this.props.history.push(Routes.NEWS_CREATE);
    }

    onLoadMore = (page: number) => {
        this.props.getList(page);
    }

    render() {
        const { error, isLoading, list, currentPage, pages } = this.props;
        return (
            <LogListView
                pages={pages}
                currentPage={currentPage}
                onLoadMore={this.onLoadMore}
                error={error}
                isLoading={isLoading}
                list={list}
                clientId={this.clientId}
            />
        );
    }
}

function bindAction(dispatch: any) {
    return {
        getNews: (page?: number) => dispatch(getList(page))
    };
}

const mapStateToProps = (state: any) => {
    return {
        isLoading: state.log.isLoading,
        list: state.log.list,
        error: state.log.error,
        currentPage: state.log.currentPage,
        pages: state.log.pages
    }
}

export default connect(
    mapStateToProps,
    bindAction
)(LogListPage);

import React from 'react';
import { connect } from 'react-redux';
import { getTunning, saveTunning } from '../Actions/staticPage';
import Tunning from '../Components/StaticTuning';

interface IProps {
	isLoading: boolean;
	error: string;
	get: () => void;
	save: (text: string) => void;
	value: string;
}

class StaticTunning extends React.Component<IProps> {

	componentDidMount() {
		this.props.get();
	}

	onSubmit = (data: string) => {
		this.props.save(data);
	}

	render() {
		const { isLoading, value } = this.props;
		return (
			<Tunning
				isLoading={isLoading}
				onSubmit={this.onSubmit}
				value={value} />
		);
	}
}

function bindAction(dispatch: any) {
	return {
		get: () => dispatch(getTunning()),
		save: (data: string) => dispatch(saveTunning(data)),
	};
}

const mapStateToProps = (state: any) => {
	return {
		isLoading: state.staticPage.isLoading,
		value: state.staticPage.tunning,
		error: state.staticPage.error
	}
}

export default connect(
	mapStateToProps,
	bindAction
)(StaticTunning);

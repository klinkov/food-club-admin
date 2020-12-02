import React from 'react';
import { connect } from 'react-redux';
import { getRoadHelp, saveRoadHelp } from './../Actions/staticPage';
import RoadHelp from '../Components/StaticRoadHelp';

interface IProps {
	isLoading: boolean;
	error: string;
	get: () => void;
	save: (text: string) => void;
	value: string;
}

class StaticRoadHelp extends React.Component<IProps> {

	componentDidMount() {
		this.props.get();
	}

	onSubmit = (data: string) => {
		this.props.save(data);
	}

	render() {
		const { isLoading, value } = this.props;
		return (
			<RoadHelp
				isLoading={isLoading}
				onSubmit={this.onSubmit}
				value={value} />
		);
	}
}

function bindAction(dispatch: any) {
	return {
		get: () => dispatch(getRoadHelp()),
		save: (data: string) => dispatch(saveRoadHelp(data)),
	};
}

const mapStateToProps = (state: any) => {
	return {
		isLoading: state.staticPage.isLoading,
		value: state.staticPage.roadHelp,
		error: state.staticPage.error
	}
}

export default connect(
	mapStateToProps,
	bindAction
)(StaticRoadHelp);

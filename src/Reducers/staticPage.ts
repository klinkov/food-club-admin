import { SET_ROAD_HELP_DATA, SET_TUNNING_DATA, SET_LOADING, SET_ERROR } from '../Actions/staticPage';

interface IState {
	tunning: string;
	roadHelp: string;
	error: number | null;
	isLoading: boolean;
};

const defaultState = {
	error: null,
	tunning: '',
	roadHelp: '',
	isLoading: false
};

export default function privacy(state: IState = defaultState, action: any) {
	switch (action.type) {
		case SET_ROAD_HELP_DATA:
			return {
				...state,
				roadHelp: action.roadHelp,
				isLoading: false
			};
		case SET_TUNNING_DATA:
			return {
				...state,
				tunning: action.tunning,
				isLoading: false
			};
		case SET_LOADING:
			return {
				...state,
				isLoading: action.isLoading
			}
		case SET_ERROR: {
			return {
				...state,
				isLoading: false,
				error: action.error
			}
		}
		default:
			return state;
	}
}

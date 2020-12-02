import Api from '.';
import { IRequestResponse } from './index';

class Privacy extends Api {
	ENDPOINT = 'privacy/'

	getData(): Promise<IRequestResponse> {
		return this.get(this.ENDPOINT);
	}

	savePolicy(policy: string): Promise<IRequestResponse> {
		return this.post(`${this.ENDPOINT}policy`, {
			policy
		});
	}

	saveUserAgreegment(userAgreegment: string): Promise<IRequestResponse> {
		return this.post(`${this.ENDPOINT}userAgreegment`, {
			userAgreegment
		});
	}
}

const pr = new Privacy();

export default pr;
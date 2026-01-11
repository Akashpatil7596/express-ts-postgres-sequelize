import { truckTypeRouter } from '@modules/truck-type';
import { roleRouter } from '@modules/role';
import { companyRouter } from '@modules/company';
import { authRouter } from '@modules/auth';
import App from '@app';

import '@models/index';

const appServer = new App([new roleRouter(), new authRouter(), new companyRouter(), new truckTypeRouter()]);

appServer.listen();

export default appServer;

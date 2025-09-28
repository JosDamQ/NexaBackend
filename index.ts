'use strict';

import 'dotenv/config';
import { connect } from './config/sequelize';
import { initServer } from './config/app';

connect();
initServer();
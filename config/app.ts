import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';

// Import routes
import transactionRoutes from '../src/transactions/transaction.routes';
import accountRoutes from '../src/accounts/account.routes';
import operationCodeRoutes from '../src/operation-codes/operationCode.routes';

const app = express();
const port = process.env.PORT || 3200;

// Config http server
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/accounts', accountRoutes);
app.use('/api/v1/operation-codes', operationCodeRoutes);

// Start Server
export function initServer(): void {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

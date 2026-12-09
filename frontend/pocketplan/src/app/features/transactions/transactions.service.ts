import { Injectable } from '@angular/core';
import { mockTransactions } from '../../core/data/mock-transactions';
import { groupTransactionsByMonth } from './utils/group-transactions-by-month';

@Injectable()
export class TransactionsService {
  readonly monthlyTransactions = groupTransactionsByMonth(mockTransactions);
}

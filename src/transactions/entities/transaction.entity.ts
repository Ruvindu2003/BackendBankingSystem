export class Transaction {
  id: number;
  userId: number;
  userName: string;
  type: 'Deposit' | 'Withdrawal' | 'Transfer' | string;
  amount: number;
  status: 'Complete' | 'Failed' | 'Blocked' | 'Pending' | 'Flagged';
  category?: string;     // e.g. 'Food', 'Utilities'
  flagReason?: string;   // For transactions needing manager approval
  timestamp: Date;
}

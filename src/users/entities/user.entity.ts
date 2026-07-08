import { SavingsGoal } from './savings-goal.entity';

export class User {
  id: number;
  name: string;
  email: string;
  password?: string; // For authentication
  role: 'Admin' | 'Manager' | 'Client' | string;
  balance: number;
  status: 'Active' | 'Suspended' | 'Flagged';
  
  // Client-specific fields
  accountNumber?: string;
  creditLimit?: number;
  creditUsed?: number;
  monthlyInvestments?: number;
  riskProfile?: 'Conservative' | 'Balanced' | 'Aggressive';
  savingsGoals?: SavingsGoal[];
}

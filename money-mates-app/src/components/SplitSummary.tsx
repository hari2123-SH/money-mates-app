
import { Card, CardContent } from "@/components/ui/card";
import { Expense, Participant } from "@/pages/Index";

interface SplitSummaryProps {
  expenses: Expense[];
  participants: Participant[];
}

interface Balance {
  participantId: string;
  balance: number; // positive means they are owed money, negative means they owe money
}

const SplitSummary = ({ expenses, participants }: SplitSummaryProps) => {
  const getParticipantName = (id: string) => {
    return participants.find(p => p.id === id)?.name || "Unknown";
  };

  const calculateBalances = (): Balance[] => {
    const balances: { [key: string]: number } = {};
    
    // Initialize balances
    participants.forEach(p => {
      balances[p.id] = 0;
    });

    // Calculate balances for each expense
    expenses.forEach(expense => {
      const splitAmount = expense.amount / expense.participants.length;
      
      // The person who paid gets credited the full amount
      balances[expense.paidBy] += expense.amount;
      
      // Each participant (including the payer) gets debited their share
      expense.participants.forEach(participantId => {
        balances[participantId] -= splitAmount;
      });
    });

    return Object.entries(balances).map(([participantId, balance]) => ({
      participantId,
      balance: Math.round(balance * 100) / 100, // Round to 2 decimal places
    }));
  };

  const balances = calculateBalances();
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  if (expenses.length === 0) {
    return (
      <p className="text-sm text-gray-500 text-center py-4">
        Add some expenses to see the split summary
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-lg font-semibold">Total Expenses</p>
        <p className="text-2xl font-bold text-green-600">₹{totalExpenses.toFixed(2)}</p>
      </div>

      <div className="space-y-2">
        <h4 className="font-medium">Balances</h4>
        {balances.map(({ participantId, balance }) => (
          <Card key={participantId} className="p-3">
            <CardContent className="p-0">
              <div className="flex justify-between items-center">
                <span className="font-medium">{getParticipantName(participantId)}</span>
                <span
                  className={`font-semibold ${
                    balance > 0
                      ? "text-green-600"
                      : balance < 0
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {balance > 0
                    ? `+₹${balance.toFixed(2)}`
                    : balance < 0
                    ? `-₹${Math.abs(balance).toFixed(2)}`
                    : "₹0.00"}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {balance > 0
                  ? "Should receive"
                  : balance < 0
                  ? "Owes"
                  : "All settled"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SplitSummary;


import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";
import { Expense, Participant } from "@/pages/Index";

interface ExpensesListProps {
  expenses: Expense[];
  participants: Participant[];
  onRemoveExpense: (id: string) => void;
}

const ExpensesList = ({ expenses, participants, onRemoveExpense }: ExpensesListProps) => {
  const getParticipantName = (id: string) => {
    return participants.find(p => p.id === id)?.name || "Unknown";
  };

  if (expenses.length === 0) {
    return (
      <p className="text-sm text-gray-500 text-center py-4">
        No expenses added yet
      </p>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {expenses.map((expense) => (
        <Card key={expense.id} className="p-3">
          <CardContent className="p-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium">{expense.description}</h4>
                <p className="text-sm text-gray-600">
                  ₹{expense.amount.toFixed(2)} paid by {getParticipantName(expense.paidBy)}
                </p>
                <p className="text-xs text-gray-500">
                  Split between: {expense.participants.map(id => getParticipantName(id)).join(", ")}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveExpense(expense.id)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ExpensesList;

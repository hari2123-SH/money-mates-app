
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users, Receipt } from "lucide-react";
import ExpenseForm from "@/components/ExpenseForm";
import ParticipantsList from "@/components/ParticipantsList";
import ExpensesList from "@/components/ExpensesList";
import SplitSummary from "@/components/SplitSummary";

export interface Participant {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: string;
  participants: string[];
  date: string;
}

const Index = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showExpenseForm, setShowExpenseForm] = useState(false);

  const addParticipant = (name: string) => {
    const newParticipant: Participant = {
      id: Date.now().toString(),
      name,
    };
    setParticipants([...participants, newParticipant]);
  };

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter(p => p.id !== id));
    // Remove participant from existing expenses
    setExpenses(expenses.map(expense => ({
      ...expense,
      participants: expense.participants.filter(pId => pId !== id)
    })));
  };

  const addExpense = (expense: Omit<Expense, 'id' | 'date'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    setExpenses([...expenses, newExpense]);
    setShowExpenseForm(false);
  };

  const removeExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Money Splitter</h1>
          <p className="text-gray-600">Split expenses easily with friends and family</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Participants Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Participants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ParticipantsList
                participants={participants}
                onAddParticipant={addParticipant}
                onRemoveParticipant={removeParticipant}
              />
            </CardContent>
          </Card>

          {/* Expenses Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                Expenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button
                  onClick={() => setShowExpenseForm(true)}
                  className="w-full"
                  disabled={participants.length < 2}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Expense
                </Button>
                
                {participants.length < 2 && (
                  <p className="text-sm text-gray-500 text-center">
                    Add at least 2 participants to start splitting expenses
                  </p>
                )}

                <ExpensesList
                  expenses={expenses}
                  participants={participants}
                  onRemoveExpense={removeExpense}
                />
              </div>
            </CardContent>
          </Card>

          {/* Split Summary Section */}
          <Card>
            <CardHeader>
              <CardTitle>Split Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <SplitSummary
                expenses={expenses}
                participants={participants}
              />
            </CardContent>
          </Card>
        </div>

        {/* Expense Form Modal */}
        {showExpenseForm && (
          <ExpenseForm
            participants={participants}
            onAddExpense={addExpense}
            onCancel={() => setShowExpenseForm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Index;

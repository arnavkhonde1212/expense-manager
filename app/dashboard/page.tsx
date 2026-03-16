"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/Client";
import { useRouter } from "next/navigation";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Button } from "@/components/ui/button";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
};

export default function Home() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Misc");
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentExpense, setCurrentExpense] = useState<Expense | null>(null);
  const [mounted, setMounted] = useState(false);

  const router = useRouter();

  // check login
  useEffect(() => {
    setMounted(true);
    fetchExpenses();

    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) router.push("/login");
    };
    checkUser();
  }, []);

  const fetchExpenses = async () => {
    const { data } = await supabase
      .from("expenses")
      .select("*")
      .order("created_at", { ascending: false });
    setExpenses(data || []);
  };

  const addExpense = async () => {
    if (!title || !amount) return alert("Enter title and amount");

    await supabase.from("expenses").insert([{ title, amount, category }]);

    setTitle("");
    setAmount("");
    setCategory("Misc");
    fetchExpenses();
  };

  const deleteExpense = async (id: string) => {
    await supabase.from("expenses").delete().eq("id", id);
    fetchExpenses();
  };

  const openEditModal = (expense: Expense) => {
    setCurrentExpense(expense);
    setModalIsOpen(true);
  };

  const updateExpense = async () => {
    if (!currentExpense) return;

    await supabase
      .from("expenses")
      .update({
        title: currentExpense.title,
        amount: currentExpense.amount,
        category: currentExpense.category,
      })
      .eq("id", currentExpense.id);

    setModalIsOpen(false);
    fetchExpenses();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  const totalAmount = mounted
    ? expenses.reduce((sum, e) => sum + Number(e.amount), 0)
    : 0;

  const categoryTotals = mounted
    ? expenses.reduce((acc: Record<string, number>, e) => {
        acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
        return acc;
      }, {})
    : {};

  const chartData = mounted
    ? Object.entries(categoryTotals).map(([name, value]) => ({ name, value }))
    : [];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden p-6">
      {/* Floating abstract shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-400 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-400 rounded-full opacity-30 blur-3xl"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 relative z-10">
        <h1 className="text-3xl font-extrabold text-indigo-700">Personal Expense Manager</h1>
        <Button
          className="bg-red-500 text-white px-4 py-2 rounded-xl shadow-[0_0_25px_rgba(220,38,38,0.5)] hover:bg-red-600"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>

      {/* Dashboard Card */}
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 max-w-3xl mx-auto">
        {/* Add Expense */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <input
            className="border rounded p-2 flex-1 min-w-[120px]"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="border rounded p-2 w-24"
            placeholder="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select
            className="border rounded p-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Misc">Misc</option>
            
          </select>
          <Button
            onClick={addExpense}
            className="py-2 px-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)]"
          >
            Add
          </Button>
        </div>

        {/* Totals */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold">Total: ₹{totalAmount}</h2>
          <div className="flex gap-2 flex-wrap mt-2">
            {Object.entries(categoryTotals).map(([cat, amt]) => (
              <div
                key={cat}
                className="bg-gray-100 rounded px-3 py-1 text-sm font-medium"
              >
                {cat}: ₹{amt}
              </div>
            ))}
          </div>
        </div>

        {/* Pie Chart */}
        {mounted && chartData.length > 0 && (
          <div className="flex justify-center mb-6">
            <PieChart width={300} height={300}>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </div>
        )}

        {/* Expenses List */}
        <ul className="space-y-2">
          {expenses.map((e) => (
            <li
              key={e.id}
              className="flex justify-between items-center border rounded p-3 bg-gray-50 shadow-sm"
            >
              <div>
                <p className="font-semibold">{e.title}</p>
                <p className="text-sm text-gray-600">
                  ₹{e.amount} — {e.category}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  className="bg-yellow-400 px-3 py-1 rounded-xl text-white shadow-[0_0_20px_rgba(251,191,36,0.5)] hover:bg-yellow-500"
                  onClick={() => openEditModal(e)}
                >
                  Edit
                </Button>
                <Button
                  className="bg-red-500 px-3 py-1 rounded-xl text-white shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:bg-red-600"
                  onClick={() => deleteExpense(e.id)}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Edit Modal */}
      {modalIsOpen && currentExpense && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-md w-full relative z-20">
            <h2 className="text-xl font-bold mb-4">Edit Expense</h2>
            <input
              className="border rounded p-2 w-full mb-2"
              value={currentExpense.title}
              onChange={(e) =>
                setCurrentExpense({ ...currentExpense, title: e.target.value })
              }
            />
            <input
              className="border rounded p-2 w-full mb-2"
              type="number"
              value={currentExpense.amount}
              onChange={(e) =>
                setCurrentExpense({ ...currentExpense, amount: Number(e.target.value) })
              }
            />
            <select
              className="border rounded p-2 w-full mb-4"
              value={currentExpense.category}
              onChange={(e) =>
                setCurrentExpense({ ...currentExpense, category: e.target.value })
              }
            >
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Misc">Misc</option>
              
            </select>
            <div className="flex justify-end gap-2">
              <Button
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                onClick={() => setModalIsOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
                onClick={updateExpense}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

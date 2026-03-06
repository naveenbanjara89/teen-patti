import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, Filter, ArrowUpRight, ArrowDownRight, IndianRupee } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const allTransactions = [
  { id: "TXN-10001", player: "Rahul Sharma", type: "Deposit", method: "UPI", amount: "₹5,000", status: "success", date: "2024-12-01 14:23" },
  { id: "TXN-10002", player: "Priya Mehta", type: "Withdrawal", method: "Bank Transfer", amount: "₹12,500", status: "pending", date: "2024-12-01 14:18" },
  { id: "TXN-10003", player: "Amit Kumar", type: "Deposit", method: "UPI", amount: "₹2,000", status: "success", date: "2024-12-01 14:10" },
  { id: "TXN-10004", player: "Neha Reddy", type: "Withdrawal", method: "Paytm", amount: "₹8,000", status: "success", date: "2024-12-01 13:55" },
  { id: "TXN-10005", player: "Vikram Patel", type: "Deposit", method: "Credit Card", amount: "₹15,000", status: "failed", date: "2024-12-01 13:42" },
  { id: "TXN-10006", player: "Anjali Singh", type: "Deposit", method: "UPI", amount: "₹3,500", status: "success", date: "2024-12-01 13:30" },
  { id: "TXN-10007", player: "Karan Joshi", type: "Withdrawal", method: "Bank Transfer", amount: "₹25,000", status: "success", date: "2024-12-01 13:15" },
  { id: "TXN-10008", player: "Divya Nair", type: "Deposit", method: "UPI", amount: "₹1,000", status: "success", date: "2024-12-01 12:58" },
  { id: "TXN-10009", player: "Rohit Verma", type: "Withdrawal", method: "Paytm", amount: "₹6,000", status: "pending", date: "2024-12-01 12:40" },
  { id: "TXN-10010", player: "Sneha Das", type: "Deposit", method: "Credit Card", amount: "₹50,000", status: "success", date: "2024-12-01 12:22" },
];

const stats = [
  { label: "Total Deposits", value: "₹76,500", change: "+15.3%", up: true },
  { label: "Total Withdrawals", value: "₹51,500", change: "+8.1%", up: true },
  { label: "Pending", value: "₹18,500", change: "-2.4%", up: false },
  { label: "Failed", value: "₹15,000", change: "-12.0%", up: false },
];

const Transactions = () => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const { toast } = useToast();

  const filtered = allTransactions.filter((t) => {
    const matchSearch = t.player.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || t.type.toLowerCase() === typeFilter;
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const handleExport = () => {
    toast({ title: "Export Started", description: "Transaction report is being generated..." });
  };

  const statusColor = (s: string) => {
    switch (s) {
      case "success": return "bg-success/10 text-success";
      case "pending": return "bg-warning/10 text-warning";
      case "failed": return "bg-destructive/10 text-destructive";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground text-sm mt-1">Track all deposits and withdrawals</p>
          </div>
          <button onClick={handleExport} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity gold-glow">
            <Download className="h-4 w-4" /> Export Report
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="card-elevated rounded-xl p-4 border border-border">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="font-display text-xl font-bold text-foreground mt-1">{s.value}</p>
              <span className={`flex items-center gap-1 text-xs font-medium mt-1 ${s.up ? "text-success" : "text-destructive"}`}>
                {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {s.change}
              </span>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by player or ID..."
              className="w-full h-10 rounded-lg bg-secondary border border-border pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-10 rounded-lg bg-secondary border border-border px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Types</option>
            <option value="deposit">Deposits</option>
            <option value="withdrawal">Withdrawals</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-lg bg-secondary border border-border px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* Table */}
        <div className="card-elevated rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">ID</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Player</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Method</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="p-4 font-mono text-xs text-muted-foreground">{tx.id}</td>
                    <td className="p-4 font-medium text-foreground">{tx.player}</td>
                    <td className="p-4">
                      <span className={`flex items-center gap-1 ${tx.type === "Deposit" ? "text-success" : "text-warning"}`}>
                        {tx.type === "Deposit" ? <ArrowDownRight className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}
                        {tx.type}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{tx.method}</td>
                    <td className="p-4 font-semibold text-foreground">{tx.amount}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(tx.status)}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-4 text-right text-muted-foreground text-xs">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Transactions;

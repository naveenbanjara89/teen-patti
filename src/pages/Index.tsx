import { motion } from "framer-motion";
import {
  Users,
  Gamepad2,
  IndianRupee,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { AdminLayout } from "@/components/AdminLayout";

const stats = [
  {
    label: "Total Players",
    value: "24,891",
    change: "+12.5%",
    up: true,
    icon: Users,
    accent: "text-primary",
  },
  {
    label: "Active Tables",
    value: "342",
    change: "+8.2%",
    up: true,
    icon: Gamepad2,
    accent: "text-success",
  },
  {
    label: "Today's Revenue",
    value: "₹8,45,230",
    change: "+18.7%",
    up: true,
    icon: IndianRupee,
    accent: "text-primary",
  },
  {
    label: "Online Players",
    value: "3,128",
    change: "-2.1%",
    up: false,
    icon: Eye,
    accent: "text-warning",
  },
];

const playerData = [
  { name: "Mon", players: 4200, revenue: 32000 },
  { name: "Tue", players: 5100, revenue: 41000 },
  { name: "Wed", players: 4800, revenue: 38000 },
  { name: "Thu", players: 6200, revenue: 52000 },
  { name: "Fri", players: 7800, revenue: 68000 },
  { name: "Sat", players: 9200, revenue: 84000 },
  { name: "Sun", players: 8600, revenue: 76000 },
];

const gameTypeData = [
  { name: "Classic", games: 1240 },
  { name: "Joker", games: 890 },
  { name: "Muflis", games: 560 },
  { name: "AK47", games: 420 },
  { name: "Royal", games: 310 },
];

const recentTransactions = [
  { id: "TXN001", player: "Rahul S.", type: "Deposit", amount: "₹5,000", status: "Success", time: "2 min ago" },
  { id: "TXN002", player: "Priya M.", type: "Withdrawal", amount: "₹12,500", status: "Pending", time: "5 min ago" },
  { id: "TXN003", player: "Amit K.", type: "Deposit", amount: "₹2,000", status: "Success", time: "8 min ago" },
  { id: "TXN004", player: "Neha R.", type: "Withdrawal", amount: "₹8,000", status: "Success", time: "12 min ago" },
  { id: "TXN005", player: "Vikram P.", type: "Deposit", amount: "₹15,000", status: "Failed", time: "15 min ago" },
];

const topPlayers = [
  { rank: 1, name: "Rahul Sharma", wins: 342, earnings: "₹2,45,000" },
  { rank: 2, name: "Priya Mehta", wins: 298, earnings: "₹1,89,000" },
  { rank: 3, name: "Amit Kumar", wins: 276, earnings: "₹1,62,000" },
  { rank: 4, name: "Neha Reddy", wins: 251, earnings: "₹1,41,000" },
  { rank: 5, name: "Vikram Patel", wins: 234, earnings: "₹1,28,000" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const Index = () => {
  return (
    <AdminLayout>
      <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
        {/* Header */}
        <motion.div variants={item}>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Welcome back! Here's your Teen Patti platform overview.</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card-elevated rounded-xl p-5 border border-border hover:border-primary/20 transition-colors group">
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-lg bg-secondary flex items-center justify-center ${stat.accent} group-hover:gold-glow transition-shadow`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? "text-success" : "text-destructive"}`}>
                  {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Charts Row */}
        <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Player Activity Chart */}
          <div className="lg:col-span-2 card-elevated rounded-xl p-5 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">Player Activity</h3>
                <p className="text-xs text-muted-foreground">Weekly active players & revenue</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Players</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /> Revenue</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={playerData}>
                  <defs>
                    <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(43, 96%, 56%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(43, 96%, 56%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 20%)" />
                  <XAxis dataKey="name" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(225, 20%, 12%)",
                      border: "1px solid hsl(225, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 20%, 92%)",
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="players" stroke="hsl(43, 96%, 56%)" fill="url(#goldGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(142, 71%, 45%)" fill="url(#greenGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Game Types Chart */}
          <div className="card-elevated rounded-xl p-5 border border-border">
            <h3 className="font-display text-lg font-semibold text-foreground mb-1">Game Modes</h3>
            <p className="text-xs text-muted-foreground mb-4">Games played by type</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gameTypeData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 20%)" />
                  <XAxis type="number" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <YAxis dataKey="name" type="category" stroke="hsl(220, 10%, 55%)" fontSize={12} width={60} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(225, 20%, 12%)",
                      border: "1px solid hsl(225, 15%, 20%)",
                      borderRadius: "8px",
                      color: "hsl(40, 20%, 92%)",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="games" fill="hsl(43, 96%, 56%)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        {/* Tables Row */}
        <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Transactions */}
          <div className="card-elevated rounded-xl p-5 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-foreground">Recent Transactions</h3>
              <button className="text-xs text-primary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-muted-foreground text-xs border-b border-border">
                    <th className="text-left pb-3 font-medium">Player</th>
                    <th className="text-left pb-3 font-medium">Type</th>
                    <th className="text-left pb-3 font-medium">Amount</th>
                    <th className="text-left pb-3 font-medium">Status</th>
                    <th className="text-right pb-3 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="py-3 font-medium text-foreground">{tx.player}</td>
                      <td className="py-3 text-muted-foreground">{tx.type}</td>
                      <td className="py-3 text-foreground">{tx.amount}</td>
                      <td className="py-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            tx.status === "Success"
                              ? "bg-success/10 text-success"
                              : tx.status === "Pending"
                              ? "bg-warning/10 text-warning"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="py-3 text-right text-muted-foreground text-xs">{tx.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Players */}
          <div className="card-elevated rounded-xl p-5 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-foreground">Top Players</h3>
              <button className="text-xs text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-3">
              {topPlayers.map((player) => (
                <div
                  key={player.rank}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/30 transition-colors"
                >
                  <span
                    className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      player.rank <= 3
                        ? "bg-primary/15 text-primary"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    #{player.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">{player.name}</p>
                    <p className="text-xs text-muted-foreground">{player.wins} wins</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">{player.earnings}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
};

export default Index;

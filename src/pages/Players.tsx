import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical, UserPlus, Ban, CheckCircle, XCircle, Eye } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const initialPlayers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98765 43210", balance: "₹24,500", wins: 342, losses: 158, status: "active", joined: "2024-01-15" },
  { id: 2, name: "Priya Mehta", email: "priya@email.com", phone: "+91 87654 32109", balance: "₹18,900", wins: 298, losses: 202, status: "active", joined: "2024-02-20" },
  { id: 3, name: "Amit Kumar", email: "amit@email.com", phone: "+91 76543 21098", balance: "₹12,300", wins: 276, losses: 224, status: "active", joined: "2024-03-10" },
  { id: 4, name: "Neha Reddy", email: "neha@email.com", phone: "+91 65432 10987", balance: "₹31,200", wins: 251, losses: 149, status: "suspended", joined: "2024-01-28" },
  { id: 5, name: "Vikram Patel", email: "vikram@email.com", phone: "+91 54321 09876", balance: "₹8,700", wins: 234, losses: 266, status: "active", joined: "2024-04-05" },
  { id: 6, name: "Anjali Singh", email: "anjali@email.com", phone: "+91 43210 98765", balance: "₹0", wins: 89, losses: 311, status: "banned", joined: "2024-05-12" },
  { id: 7, name: "Karan Joshi", email: "karan@email.com", phone: "+91 32109 87654", balance: "₹45,600", wins: 412, losses: 88, status: "active", joined: "2023-11-30" },
  { id: 8, name: "Divya Nair", email: "divya@email.com", phone: "+91 21098 76543", balance: "₹15,800", wins: 178, losses: 122, status: "active", joined: "2024-06-01" },
];

const Players = () => {
  const [players, setPlayers] = useState(initialPlayers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPlayer, setSelectedPlayer] = useState<typeof initialPlayers[0] | null>(null);
  const { toast } = useToast();

  const filtered = players.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const toggleStatus = (id: number) => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "active" ? "suspended" : p.status === "suspended" ? "active" : p.status }
          : p
      )
    );
    toast({ title: "Player status updated" });
  };

  const banPlayer = (id: number) => {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, status: "banned" } : p)));
    toast({ title: "Player banned", variant: "destructive" });
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Players</h1>
            <p className="text-muted-foreground text-sm mt-1">{players.length} total players registered</p>
          </div>
          <button className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity gold-glow">
            <UserPlus className="h-4 w-4" /> Add Player
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search players..."
              className="w-full h-10 rounded-lg bg-secondary border border-border pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2">
            {["all", "active", "suspended", "banned"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`h-10 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${
                  statusFilter === s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card-elevated rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">Player</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Balance</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">W/L</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Joined</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((player) => (
                  <tr key={player.id} className="hover:bg-secondary/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                          {player.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{player.name}</p>
                          <p className="text-xs text-muted-foreground">{player.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-foreground">{player.balance}</td>
                    <td className="p-4">
                      <span className="text-success">{player.wins}W</span>
                      <span className="text-muted-foreground mx-1">/</span>
                      <span className="text-destructive">{player.losses}L</span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        player.status === "active" ? "bg-success/10 text-success" : player.status === "suspended" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"
                      }`}>
                        {player.status}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{player.joined}</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setSelectedPlayer(player)} className="h-8 w-8 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button onClick={() => toggleStatus(player.id)} className="h-8 w-8 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                          {player.status === "active" ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                        </button>
                        <button onClick={() => banPlayer(player.id)} className="h-8 w-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors">
                          <Ban className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Player Detail Modal */}
        {selectedPlayer && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedPlayer(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-elevated rounded-2xl border border-border p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {selectedPlayer.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">{selectedPlayer.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPlayer.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Phone</p><p className="font-medium text-foreground mt-0.5">{selectedPlayer.phone}</p></div>
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Balance</p><p className="font-medium text-foreground mt-0.5">{selectedPlayer.balance}</p></div>
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Total Wins</p><p className="font-medium text-success mt-0.5">{selectedPlayer.wins}</p></div>
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Total Losses</p><p className="font-medium text-destructive mt-0.5">{selectedPlayer.losses}</p></div>
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Status</p><p className="font-medium text-foreground mt-0.5 capitalize">{selectedPlayer.status}</p></div>
                <div className="p-3 rounded-lg bg-secondary"><p className="text-muted-foreground text-xs">Joined</p><p className="font-medium text-foreground mt-0.5">{selectedPlayer.joined}</p></div>
              </div>
              <button onClick={() => setSelectedPlayer(null)} className="w-full mt-6 h-10 rounded-lg bg-secondary text-foreground font-medium text-sm hover:bg-secondary/80 transition-colors">
                Close
              </button>
            </motion.div>
          </div>
        )}
      </motion.div>
    </AdminLayout>
  );
};

export default Players;

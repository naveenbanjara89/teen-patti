import { useState } from "react";
import { motion } from "framer-motion";
import { Users, IndianRupee, Eye, Pause, Play, Plus } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const initialTables = [
  { id: 1, name: "Royal Flush Room", type: "Classic", minBet: "₹100", maxBet: "₹10,000", players: 6, maxPlayers: 6, status: "full", pot: "₹45,200" },
  { id: 2, name: "High Rollers", type: "Joker", minBet: "₹500", maxBet: "₹50,000", players: 4, maxPlayers: 6, status: "active", pot: "₹1,28,000" },
  { id: 3, name: "Beginner's Luck", type: "Classic", minBet: "₹10", maxBet: "₹1,000", players: 3, maxPlayers: 6, status: "active", pot: "₹2,400" },
  { id: 4, name: "Muflis Madness", type: "Muflis", minBet: "₹200", maxBet: "₹20,000", players: 5, maxPlayers: 6, status: "active", pot: "₹67,800" },
  { id: 5, name: "AK47 Arena", type: "AK47", minBet: "₹1,000", maxBet: "₹1,00,000", players: 2, maxPlayers: 6, status: "active", pot: "₹3,45,000" },
  { id: 6, name: "Casual Corner", type: "Classic", minBet: "₹10", maxBet: "₹500", players: 0, maxPlayers: 6, status: "empty", pot: "₹0" },
  { id: 7, name: "VIP Lounge", type: "Royal", minBet: "₹5,000", maxBet: "₹5,00,000", players: 4, maxPlayers: 4, status: "full", pot: "₹12,50,000" },
  { id: 8, name: "Training Table", type: "Classic", minBet: "₹0", maxBet: "₹0", players: 0, maxPlayers: 6, status: "paused", pot: "₹0" },
];

const GameTables = () => {
  const [tables, setTables] = useState(initialTables);
  const [typeFilter, setTypeFilter] = useState("all");
  const { toast } = useToast();

  const filtered = tables.filter((t) => typeFilter === "all" || t.type === typeFilter);
  const types = ["all", ...Array.from(new Set(tables.map((t) => t.type)))];

  const togglePause = (id: number) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "paused" ? "empty" : "paused" } : t
      )
    );
    toast({ title: "Table status updated" });
  };

  const statusColor = (s: string) => {
    switch (s) {
      case "active": return "bg-success/10 text-success";
      case "full": return "bg-primary/10 text-primary";
      case "empty": return "bg-secondary text-muted-foreground";
      case "paused": return "bg-warning/10 text-warning";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Game Tables</h1>
            <p className="text-muted-foreground text-sm mt-1">{tables.filter((t) => t.status === "active" || t.status === "full").length} active tables</p>
          </div>
          <button className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity gold-glow">
            <Plus className="h-4 w-4" /> Create Table
          </button>
        </div>

        <div className="flex gap-2 flex-wrap">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`h-9 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${
                typeFilter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((table) => (
            <div key={table.id} className="card-elevated rounded-xl border border-border p-5 hover:border-primary/20 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-semibold text-foreground">{table.name}</h3>
                  <span className="text-xs text-muted-foreground">{table.type} Mode</span>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor(table.status)}`}>
                  {table.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-secondary">
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                    <Users className="h-3 w-3" />
                    <span className="text-xs">Players</span>
                  </div>
                  <p className="font-semibold text-foreground text-sm">{table.players}/{table.maxPlayers}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-secondary">
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
                    <IndianRupee className="h-3 w-3" />
                    <span className="text-xs">Pot</span>
                  </div>
                  <p className="font-semibold text-primary text-sm">{table.pot}</p>
                </div>
              </div>

              <div className="text-xs text-muted-foreground mb-4">
                Bet Range: {table.minBet} - {table.maxBet}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 h-9 rounded-lg bg-secondary text-foreground text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-secondary/80 transition-colors">
                  <Eye className="h-3.5 w-3.5" /> View
                </button>
                <button
                  onClick={() => togglePause(table.id)}
                  className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  {table.status === "paused" ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default GameTables;

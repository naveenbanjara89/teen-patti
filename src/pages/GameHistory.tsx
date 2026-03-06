import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye, Trophy, IndianRupee, Clock, Users } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";

const gameHistory = [
  { id: "G-50001", table: "Royal Flush Room", type: "Classic", players: ["Rahul S.", "Priya M.", "Amit K."], winner: "Rahul S.", pot: "₹15,200", duration: "12m 34s", date: "2024-12-01 14:23" },
  { id: "G-50002", table: "High Rollers", type: "Joker", players: ["Karan J.", "Vikram P.", "Neha R.", "Divya N."], winner: "Karan J.", pot: "₹82,500", duration: "28m 15s", date: "2024-12-01 14:10" },
  { id: "G-50003", table: "Muflis Madness", type: "Muflis", players: ["Sneha D.", "Rohit V.", "Anjali S."], winner: "Anjali S.", pot: "₹6,800", duration: "8m 42s", date: "2024-12-01 13:55" },
  { id: "G-50004", table: "AK47 Arena", type: "AK47", players: ["Rahul S.", "Karan J."], winner: "Karan J.", pot: "₹1,45,000", duration: "35m 20s", date: "2024-12-01 13:30" },
  { id: "G-50005", table: "Beginner's Luck", type: "Classic", players: ["Divya N.", "Rohit V.", "Sneha D.", "Amit K.", "Priya M."], winner: "Priya M.", pot: "₹3,200", duration: "15m 08s", date: "2024-12-01 13:12" },
  { id: "G-50006", table: "VIP Lounge", type: "Royal", players: ["Karan J.", "Rahul S.", "Vikram P.", "Neha R."], winner: "Rahul S.", pot: "₹4,50,000", duration: "45m 33s", date: "2024-12-01 12:45" },
  { id: "G-50007", table: "Royal Flush Room", type: "Classic", players: ["Amit K.", "Anjali S.", "Rohit V."], winner: "Amit K.", pot: "₹9,600", duration: "11m 22s", date: "2024-12-01 12:20" },
  { id: "G-50008", table: "High Rollers", type: "Joker", players: ["Priya M.", "Neha R.", "Divya N."], winner: "Neha R.", pot: "₹56,000", duration: "22m 47s", date: "2024-12-01 11:58" },
];

const GameHistory = () => {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selected, setSelected] = useState<typeof gameHistory[0] | null>(null);

  const types = ["all", ...Array.from(new Set(gameHistory.map((g) => g.type)))];
  const filtered = gameHistory.filter((g) => {
    const matchSearch = g.id.toLowerCase().includes(search.toLowerCase()) || g.table.toLowerCase().includes(search.toLowerCase()) || g.winner.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || g.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Game History</h1>
          <p className="text-muted-foreground text-sm mt-1">Complete record of all games played</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, table, or winner..."
              className="w-full h-10 rounded-lg bg-secondary border border-border pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {types.map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)} className={`h-10 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${typeFilter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="card-elevated rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">Game ID</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Table</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Winner</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Pot</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Duration</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((game) => (
                  <tr key={game.id} className="hover:bg-secondary/20 transition-colors cursor-pointer" onClick={() => setSelected(game)}>
                    <td className="p-4 font-mono text-xs text-muted-foreground">{game.id}</td>
                    <td className="p-4 font-medium text-foreground">{game.table}</td>
                    <td className="p-4"><span className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium">{game.type}</span></td>
                    <td className="p-4"><span className="flex items-center gap-1.5 text-primary"><Trophy className="h-3 w-3" />{game.winner}</span></td>
                    <td className="p-4 font-semibold text-foreground">{game.pot}</td>
                    <td className="p-4 text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{game.duration}</td>
                    <td className="p-4 text-right text-muted-foreground text-xs">{game.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card-elevated rounded-2xl border border-border p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Game Details</h3>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-secondary"><p className="text-xs text-muted-foreground">Game ID</p><p className="font-mono text-sm text-foreground mt-0.5">{selected.id}</p></div>
                  <div className="p-3 rounded-lg bg-secondary"><p className="text-xs text-muted-foreground">Table</p><p className="text-sm text-foreground mt-0.5">{selected.table}</p></div>
                  <div className="p-3 rounded-lg bg-secondary"><p className="text-xs text-muted-foreground">Type</p><p className="text-sm text-foreground mt-0.5">{selected.type}</p></div>
                  <div className="p-3 rounded-lg bg-secondary"><p className="text-xs text-muted-foreground">Duration</p><p className="text-sm text-foreground mt-0.5">{selected.duration}</p></div>
                </div>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Winner</p>
                      <p className="text-sm font-semibold text-primary mt-0.5 flex items-center gap-1"><Trophy className="h-3.5 w-3.5" />{selected.winner}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Pot Won</p>
                      <p className="text-sm font-bold text-primary mt-0.5">{selected.pot}</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-secondary">
                  <p className="text-xs text-muted-foreground mb-2">Players ({selected.players.length})</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.players.map((p) => (
                      <span key={p} className={`px-2 py-1 rounded-md text-xs ${p === selected.winner ? "bg-primary/10 text-primary font-medium" : "bg-muted text-foreground"}`}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="w-full mt-4 h-10 rounded-lg bg-secondary text-foreground font-medium text-sm hover:bg-secondary/80 transition-colors">Close</button>
            </motion.div>
          </div>
        )}
      </motion.div>
    </AdminLayout>
  );
};

export default GameHistory;

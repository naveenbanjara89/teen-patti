import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, Lock, Unlock, Eye, Ban, AlertTriangle, CheckCircle, Search } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const securityLogs = [
  { id: 1, event: "Failed Login Attempt", user: "unknown@hack.com", ip: "192.168.1.45", severity: "high", time: "2 min ago" },
  { id: 2, event: "Password Changed", user: "rahul@email.com", ip: "103.24.56.78", severity: "low", time: "15 min ago" },
  { id: 3, event: "Suspicious Betting", user: "anjali@email.com", ip: "45.67.89.12", severity: "high", time: "30 min ago" },
  { id: 4, event: "Multiple Device Login", user: "karan@email.com", ip: "78.90.12.34", severity: "medium", time: "1 hour ago" },
  { id: 5, event: "API Rate Limit Hit", user: "System", ip: "10.0.0.1", severity: "medium", time: "2 hours ago" },
  { id: 6, event: "Admin Login", user: "admin@teenpatti.com", ip: "127.0.0.1", severity: "low", time: "3 hours ago" },
  { id: 7, event: "Bulk Account Creation", user: "unknown", ip: "203.45.67.89", severity: "high", time: "4 hours ago" },
  { id: 8, event: "2FA Enabled", user: "priya@email.com", ip: "56.78.90.12", severity: "low", time: "5 hours ago" },
];

const securityStats = [
  { label: "Blocked IPs", value: "47", icon: Ban },
  { label: "Active Threats", value: "3", icon: ShieldAlert },
  { label: "Security Score", value: "87%", icon: ShieldCheck },
  { label: "2FA Enabled", value: "68%", icon: Lock },
];

const Security = () => {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [twoFA, setTwoFA] = useState(true);
  const [ipBlocking, setIpBlocking] = useState(true);
  const [rateLimit, setRateLimit] = useState(true);
  const { toast } = useToast();

  const filtered = securityLogs.filter((l) => {
    const matchSearch = l.event.toLowerCase().includes(search.toLowerCase()) || l.user.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = severityFilter === "all" || l.severity === severityFilter;
    return matchSearch && matchSeverity;
  });

  const sevColor = (s: string) => {
    switch (s) {
      case "high": return "bg-destructive/10 text-destructive";
      case "medium": return "bg-warning/10 text-warning";
      case "low": return "bg-success/10 text-success";
      default: return "bg-secondary text-muted-foreground";
    }
  };

  const Toggle = ({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) => (
    <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <button
        onClick={() => { onChange(!value); toast({ title: `${label} ${!value ? "enabled" : "disabled"}` }); }}
        className={`h-6 w-11 rounded-full transition-colors relative ${value ? "bg-success" : "bg-muted"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Security</h1>
          <p className="text-muted-foreground text-sm mt-1">Monitor threats and manage security settings</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {securityStats.map((s) => (
            <div key={s.label} className="card-elevated rounded-xl p-5 border border-border">
              <s.icon className="h-5 w-5 text-primary mb-2" />
              <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Security Settings */}
          <div className="card-elevated rounded-xl border border-border p-5">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Security Settings</h3>
            <div className="space-y-3">
              <Toggle value={twoFA} onChange={setTwoFA} label="Enforce 2FA" />
              <Toggle value={ipBlocking} onChange={setIpBlocking} label="Auto IP Blocking" />
              <Toggle value={rateLimit} onChange={setRateLimit} label="API Rate Limiting" />
            </div>
          </div>

          {/* Security Log */}
          <div className="lg:col-span-2 card-elevated rounded-xl border border-border p-5">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Security Log</h3>
            <div className="flex gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search logs..."
                  className="w-full h-9 rounded-lg bg-secondary border border-border pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}
                className="h-9 rounded-lg bg-secondary border border-border px-3 text-sm text-foreground focus:outline-none">
                <option value="all">All</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {filtered.map((log) => (
                <div key={log.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors">
                  <AlertTriangle className={`h-4 w-4 shrink-0 ${log.severity === "high" ? "text-destructive" : log.severity === "medium" ? "text-warning" : "text-success"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{log.event}</p>
                    <p className="text-xs text-muted-foreground">{log.user} • {log.ip}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${sevColor(log.severity)}`}>{log.severity}</span>
                    <p className="text-xs text-muted-foreground mt-1">{log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Security;

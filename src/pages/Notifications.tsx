import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Check, Trash2, Send, AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const initialNotifications = [
  { id: 1, type: "alert", title: "Suspicious Activity Detected", message: "Player Anjali Singh flagged for unusual betting patterns on AK47 Arena.", time: "5 min ago", read: false },
  { id: 2, type: "success", title: "Withdrawal Approved", message: "₹25,000 withdrawal for Karan Joshi processed successfully via bank transfer.", time: "12 min ago", read: false },
  { id: 3, type: "info", title: "New Player Registration Spike", message: "42 new players registered in the last hour. 15% above average.", time: "30 min ago", read: false },
  { id: 4, type: "error", title: "Payment Gateway Error", message: "Razorpay gateway returning 503 errors. 3 transactions affected.", time: "1 hour ago", read: true },
  { id: 5, type: "info", title: "Server Maintenance Scheduled", message: "Planned maintenance on March 10, 2026 from 2:00 AM to 4:00 AM IST.", time: "2 hours ago", read: true },
  { id: 6, type: "success", title: "Daily Backup Complete", message: "Database backup completed successfully. 2.4 GB archived.", time: "3 hours ago", read: true },
  { id: 7, type: "alert", title: "High Table Load", message: "VIP Lounge table pot exceeded ₹10,00,000. Manual review recommended.", time: "4 hours ago", read: true },
  { id: 8, type: "info", title: "New Game Mode Available", message: "Royal Flush mode has been enabled. 12 tables created.", time: "5 hours ago", read: true },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("all");
  const [newTitle, setNewTitle] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();

  const filtered = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter === "read") return n.read;
    return true;
  });

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast({ title: "All notifications marked as read" });
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    toast({ title: "Notification deleted" });
  };

  const sendNotification = () => {
    if (!newTitle.trim() || !newMessage.trim()) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    const n = { id: Date.now(), type: "info" as const, title: newTitle, message: newMessage, time: "Just now", read: false };
    setNotifications((prev) => [n, ...prev]);
    setNewTitle("");
    setNewMessage("");
    toast({ title: "Notification sent to all players" });
  };

  const iconMap: Record<string, React.ReactNode> = {
    alert: <AlertTriangle className="h-4 w-4 text-warning" />,
    success: <CheckCircle className="h-4 w-4 text-success" />,
    error: <XCircle className="h-4 w-4 text-destructive" />,
    info: <Info className="h-4 w-4 text-primary" />,
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground text-sm mt-1">{notifications.filter((n) => !n.read).length} unread notifications</p>
          </div>
          <button onClick={markAllRead} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors">
            <Check className="h-4 w-4" /> Mark All Read
          </button>
        </div>

        {/* Send Notification */}
        <div className="card-elevated rounded-xl border border-border p-5">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">Send Push Notification</h3>
          <div className="space-y-3">
            <input
              type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Notification title..." maxLength={100}
              className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <textarea
              value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Notification message..." maxLength={500} rows={3}
              className="w-full rounded-lg bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
            <button onClick={sendNotification} className="inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity gold-glow">
              <Send className="h-4 w-4" /> Send to All Players
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {["all", "unread", "read"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`h-9 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="space-y-2">
          {filtered.map((n) => (
            <div key={n.id} className={`card-elevated rounded-xl border p-4 flex items-start gap-4 transition-colors ${n.read ? "border-border opacity-70" : "border-primary/20"}`}>
              <div className="mt-0.5">{iconMap[n.type]}</div>
              <div className="flex-1 min-w-0" onClick={() => markRead(n.id)}>
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-foreground text-sm">{n.title}</h4>
                  {!n.read && <span className="h-2 w-2 rounded-full bg-primary animate-pulse-gold" />}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{n.message}</p>
                <p className="text-xs text-muted-foreground/60 mt-2">{n.time}</p>
              </div>
              <button onClick={() => deleteNotification(n.id)} className="h-8 w-8 rounded-lg hover:bg-destructive/10 flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors shrink-0">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Notifications;

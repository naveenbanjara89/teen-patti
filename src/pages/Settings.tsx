import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Globe, Bell, Palette, Database, Shield, CreditCard } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const { toast } = useToast();

  const [general, setGeneral] = useState({
    appName: "Teen Patti Pro",
    currency: "INR",
    timezone: "Asia/Kolkata",
    maintenanceMode: false,
  });

  const [game, setGame] = useState({
    minPlayers: "2",
    maxPlayers: "6",
    defaultBuyIn: "1000",
    rakePercentage: "5",
    autoStartDelay: "30",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    dailyReport: true,
    weeklyReport: true,
  });

  const [payment, setPayment] = useState({
    minDeposit: "100",
    maxDeposit: "500000",
    minWithdrawal: "500",
    maxWithdrawal: "200000",
    autoApproveLimit: "10000",
  });

  const handleSave = (section: string) => {
    toast({ title: `${section} settings saved successfully` });
  };

  const Toggle = ({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) => (
    <div className="flex items-center justify-between">
      <span className="text-sm text-foreground">{label}</span>
      <button onClick={() => onChange(!value)} className={`h-6 w-11 rounded-full transition-colors relative ${value ? "bg-success" : "bg-muted"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );

  const Input = ({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
    <div>
      <label className="text-sm font-medium text-muted-foreground block mb-1.5">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
    </div>
  );

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure your platform settings</p>
        </div>

        {/* General */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <Globe className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">General Settings</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Application Name" value={general.appName} onChange={(v) => setGeneral({ ...general, appName: v })} />
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Currency</label>
              <select value={general.currency} onChange={(e) => setGeneral({ ...general, currency: e.target.value })}
                className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Timezone</label>
              <select value={general.timezone} onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York (EST)</option>
              </select>
            </div>
            <div className="flex items-end">
              <Toggle value={general.maintenanceMode} onChange={(v) => setGeneral({ ...general, maintenanceMode: v })} label="Maintenance Mode" />
            </div>
          </div>
          <button onClick={() => handleSave("General")} className="mt-5 inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>

        {/* Game Settings */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <Database className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Game Settings</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input label="Min Players per Table" value={game.minPlayers} onChange={(v) => setGame({ ...game, minPlayers: v })} type="number" />
            <Input label="Max Players per Table" value={game.maxPlayers} onChange={(v) => setGame({ ...game, maxPlayers: v })} type="number" />
            <Input label="Default Buy-in (₹)" value={game.defaultBuyIn} onChange={(v) => setGame({ ...game, defaultBuyIn: v })} type="number" />
            <Input label="Rake Percentage (%)" value={game.rakePercentage} onChange={(v) => setGame({ ...game, rakePercentage: v })} type="number" />
            <Input label="Auto-start Delay (sec)" value={game.autoStartDelay} onChange={(v) => setGame({ ...game, autoStartDelay: v })} type="number" />
          </div>
          <button onClick={() => handleSave("Game")} className="mt-5 inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>

        {/* Payment Settings */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <CreditCard className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Payment Settings</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Input label="Min Deposit (₹)" value={payment.minDeposit} onChange={(v) => setPayment({ ...payment, minDeposit: v })} type="number" />
            <Input label="Max Deposit (₹)" value={payment.maxDeposit} onChange={(v) => setPayment({ ...payment, maxDeposit: v })} type="number" />
            <Input label="Min Withdrawal (₹)" value={payment.minWithdrawal} onChange={(v) => setPayment({ ...payment, minWithdrawal: v })} type="number" />
            <Input label="Max Withdrawal (₹)" value={payment.maxWithdrawal} onChange={(v) => setPayment({ ...payment, maxWithdrawal: v })} type="number" />
            <Input label="Auto-approve Limit (₹)" value={payment.autoApproveLimit} onChange={(v) => setPayment({ ...payment, autoApproveLimit: v })} type="number" />
          </div>
          <button onClick={() => handleSave("Payment")} className="mt-5 inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>

        {/* Notification Settings */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Notification Preferences</h3>
          </div>
          <div className="space-y-4">
            <Toggle value={notifications.emailAlerts} onChange={(v) => setNotifications({ ...notifications, emailAlerts: v })} label="Email Alerts" />
            <Toggle value={notifications.smsAlerts} onChange={(v) => setNotifications({ ...notifications, smsAlerts: v })} label="SMS Alerts" />
            <Toggle value={notifications.pushNotifications} onChange={(v) => setNotifications({ ...notifications, pushNotifications: v })} label="Push Notifications" />
            <Toggle value={notifications.dailyReport} onChange={(v) => setNotifications({ ...notifications, dailyReport: v })} label="Daily Report Email" />
            <Toggle value={notifications.weeklyReport} onChange={(v) => setNotifications({ ...notifications, weeklyReport: v })} label="Weekly Report Email" />
          </div>
          <button onClick={() => handleSave("Notification")} className="mt-5 inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            <Save className="h-4 w-4" /> Save Changes
          </button>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Settings;

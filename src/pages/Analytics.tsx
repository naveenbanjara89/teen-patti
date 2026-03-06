import { motion } from "framer-motion";
import { AdminLayout } from "@/components/AdminLayout";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 245000, players: 18200 },
  { month: "Feb", revenue: 312000, players: 19800 },
  { month: "Mar", revenue: 289000, players: 21500 },
  { month: "Apr", revenue: 378000, players: 23100 },
  { month: "May", revenue: 425000, players: 24200 },
  { month: "Jun", revenue: 398000, players: 24891 },
];

const gameTypeRevenue = [
  { name: "Classic", value: 45, color: "hsl(43, 96%, 56%)" },
  { name: "Joker", value: 25, color: "hsl(142, 71%, 45%)" },
  { name: "Muflis", value: 15, color: "hsl(200, 80%, 50%)" },
  { name: "AK47", value: 10, color: "hsl(280, 70%, 55%)" },
  { name: "Royal", value: 5, color: "hsl(0, 72%, 51%)" },
];

const hourlyActivity = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  players: Math.floor(Math.random() * 3000 + (i >= 18 || i <= 2 ? 4000 : 500)),
}));

const retentionData = [
  { day: "Day 1", rate: 100 },
  { day: "Day 3", rate: 72 },
  { day: "Day 7", rate: 54 },
  { day: "Day 14", rate: 41 },
  { day: "Day 30", rate: 28 },
  { day: "Day 60", rate: 19 },
  { day: "Day 90", rate: 14 },
];

const tooltipStyle = {
  backgroundColor: "hsl(225, 20%, 12%)",
  border: "1px solid hsl(225, 15%, 20%)",
  borderRadius: "8px",
  color: "hsl(40, 20%, 92%)",
  fontSize: 12,
};

const kpis = [
  { label: "ARPU", value: "₹342", desc: "Avg Revenue Per User" },
  { label: "DAU/MAU", value: "32%", desc: "Stickiness Ratio" },
  { label: "Avg Session", value: "24 min", desc: "Average Session Duration" },
  { label: "Churn Rate", value: "6.2%", desc: "Monthly Churn" },
];

const Analytics = () => {
  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Platform performance insights</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((k) => (
            <div key={k.label} className="card-elevated rounded-xl p-5 border border-border">
              <p className="text-xs text-muted-foreground">{k.desc}</p>
              <p className="font-display text-2xl font-bold text-primary mt-1">{k.value}</p>
              <p className="text-sm font-medium text-foreground mt-0.5">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Revenue & Players */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 card-elevated rounded-xl p-5 border border-border">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Revenue & Player Growth</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(43, 96%, 56%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(43, 96%, 56%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 20%)" />
                  <XAxis dataKey="month" stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(43, 96%, 56%)" fill="url(#revGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="players" stroke="hsl(142, 71%, 45%)" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-elevated rounded-xl p-5 border border-border">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Revenue by Game Type</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={gameTypeRevenue} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                    {gameTypeRevenue.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Hourly Activity & Retention */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card-elevated rounded-xl p-5 border border-border">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Hourly Player Activity</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 20%)" />
                  <XAxis dataKey="hour" stroke="hsl(220, 10%, 55%)" fontSize={10} interval={3} />
                  <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="players" fill="hsl(43, 96%, 56%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-elevated rounded-xl p-5 border border-border">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">Player Retention</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={retentionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 15%, 20%)" />
                  <XAxis dataKey="day" stroke="hsl(220, 10%, 55%)" fontSize={11} />
                  <YAxis stroke="hsl(220, 10%, 55%)" fontSize={12} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="rate" stroke="hsl(0, 72%, 51%)" strokeWidth={2} dot={{ fill: "hsl(0, 72%, 51%)" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Analytics;

import { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, MessageSquare, Book, Phone, Mail, ExternalLink, Send, ChevronDown, ChevronUp } from "lucide-react";
import { AdminLayout } from "@/components/AdminLayout";
import { useToast } from "@/hooks/use-toast";

const faqs = [
  { q: "How do I add a new game table?", a: "Navigate to Game Tables page and click 'Create Table'. Fill in the table name, game type, bet range, and player limit. The table will be created immediately and available for players." },
  { q: "How are rake percentages calculated?", a: "Rake is calculated as a percentage of each pot. The default is 5% with a cap based on the table stakes. You can adjust this in Settings > Game Settings." },
  { q: "How do I handle disputed transactions?", a: "Go to Transactions page, find the disputed transaction, and click on it for details. You can manually approve, reject, or refund from the transaction detail view." },
  { q: "What triggers the security alerts?", a: "Security alerts are triggered by: failed login attempts (3+), unusual betting patterns, multiple device logins, suspicious IP addresses, and API rate limit violations." },
  { q: "How do I export player data?", a: "Navigate to the Players page, apply any filters needed, then click the Export button in the top right. Data will be exported as a CSV file." },
];

const Support = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [ticketPriority, setTicketPriority] = useState("medium");
  const { toast } = useToast();

  const submitTicket = () => {
    if (!ticketSubject.trim() || !ticketMessage.trim()) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    toast({ title: "Support Ticket Created", description: "Our team will respond within 24 hours." });
    setTicketSubject("");
    setTicketMessage("");
  };

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Support</h1>
          <p className="text-muted-foreground text-sm mt-1">Get help and contact our support team</p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="card-elevated rounded-xl border border-border p-5 text-center hover:border-primary/20 transition-colors cursor-pointer">
            <Book className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground">Documentation</h3>
            <p className="text-xs text-muted-foreground mt-1">Browse admin guides</p>
          </div>
          <div className="card-elevated rounded-xl border border-border p-5 text-center hover:border-primary/20 transition-colors cursor-pointer">
            <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground">Phone Support</h3>
            <p className="text-xs text-muted-foreground mt-1">+91 1800-XXX-XXXX</p>
          </div>
          <div className="card-elevated rounded-xl border border-border p-5 text-center hover:border-primary/20 transition-colors cursor-pointer">
            <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="font-display font-semibold text-foreground">Email Support</h3>
            <p className="text-xs text-muted-foreground mt-1">support@teenpatti.com</p>
          </div>
        </div>

        {/* FAQ */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Frequently Asked Questions</h3>
          </div>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-lg border border-border overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/30 transition-colors"
                >
                  <span className="text-sm font-medium text-foreground">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />}
                </button>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Submit Ticket */}
        <div className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-5">
            <MessageSquare className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-foreground">Submit a Support Ticket</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Subject</label>
              <input type="text" value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} placeholder="Brief description of your issue..." maxLength={200}
                className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Priority</label>
              <select value={ticketPriority} onChange={(e) => setTicketPriority(e.target.value)}
                className="w-full h-10 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground block mb-1.5">Message</label>
              <textarea value={ticketMessage} onChange={(e) => setTicketMessage(e.target.value)} placeholder="Describe your issue in detail..." rows={5} maxLength={2000}
                className="w-full rounded-lg bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
            </div>
            <button onClick={submitTicket} className="inline-flex items-center gap-2 h-10 px-6 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity gold-glow">
              <Send className="h-4 w-4" /> Submit Ticket
            </button>
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};

export default Support;

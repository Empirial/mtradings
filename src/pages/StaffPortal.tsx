import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import {
    BarChart3,
    Bell,
    KeyRound,
    Receipt,
    LogOut,
    TrendingUp,
    Users,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import tradingBotHero from "@/assets/trading-bot-hero.png";

type StaffView = "analytics" | "notifications" | "balances" | "payments";

// Recharts Mock Data
const analyticsData = [
    { name: "Mon", users: 400 },
    { name: "Tue", users: 500 },
    { name: "Wed", users: 450 },
    { name: "Thu", users: 700 },
    { name: "Fri", users: 600 },
    { name: "Sat", users: 900 },
    { name: "Sun", users: 1204 },
];

// Mock Data
const mockMentors = [
    { id: "1", name: "John Doe", balance: 5, totalCreated: 15 },
    { id: "2", name: "Sarah Smith", balance: 20, totalCreated: 30 },
    { id: "3", name: "Mike Johnson", balance: 2, totalCreated: 10 },
];

const mockNotifications = [
    { id: "1", type: "new_mentor", title: "New Mentor Registration", detail: "Alex Taylor applied for mentorship.", time: "10m ago", pending: true },
    { id: "2", type: "license_key", title: "License Key Issue", detail: "John Doe failed to generate a key.", time: "1h ago", pending: true },
    { id: "3", type: "new_mentor", title: "New Mentor Registration", detail: "Emma White's payment was successful.", time: "3h ago", pending: false },
];

const mockPayments = [
    { id: "1", mentorName: "Alex Taylor", amount: "R 1,000", status: "Successful", date: "Today, 10:45 AM" },
    { id: "2", mentorName: "Sarah Smith", amount: "R 1,000", status: "Successful", date: "Yesterday, 2:15 PM" },
    { id: "3", mentorName: "David Brown", amount: "R 1,000", status: "Failed", date: "Yesterday, 9:30 AM" },
];

export const StaffPortal = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [activeView, setActiveView] = useState<StaffView>("analytics");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username && password) setIsLoggedIn(true);
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm bg-black border border-white/10 rounded-3xl p-8 shadow-[0_0_40px_rgba(255,255,255,0.03)] relative overflow-hidden animation-fade-in backdrop-blur-xl">
                    <div className="flex flex-col items-center mb-8">
                        <div className="relative mb-4">
                            <div className="w-24 h-24 rounded-full overflow-hidden bg-black border-2 border-white/10 p-2 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                <div className="w-full h-full rounded-full overflow-hidden flex flex-col items-center justify-center bg-black">
                                    <img src={tradingBotHero} alt="Logo" className="w-full h-full object-cover opacity-90" />
                                </div>
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">Staff Login</h2>
                        <p className="text-sm text-primary font-bold mt-1 tracking-widest uppercase">M Tradings Admin</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="username" className="text-sm text-white/60">Admin ID / Email</Label>
                            <Input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 transition-colors" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-sm text-white/60">Password</Label>
                            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 transition-colors" />
                        </div>
                        <Button type="submit" className="w-full h-14 rounded-xl bg-primary text-white hover:bg-primary/90 font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-[1.02] transition-all">
                            Access Portal
                        </Button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black flex flex-col pb-12">
            {/* Staff Header */}
            <div className="bg-black border-b border-white/10 px-6 pt-12 pb-6 sticky top-0 z-50">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                            <span className="font-bold text-primary text-xl">M</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white tracking-tight">Staff Portal</h1>
                            <p className="text-white/50 text-sm font-medium">Administrator Dashboard</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(false)} className="rounded-full text-white/50 hover:bg-danger/20 hover:text-danger transition-colors">
                        <LogOut className="w-5 h-5" />
                    </Button>
                </div>

                {/* Top Navigation Pills */}
                <div className="flex gap-2 p-1.5 bg-black border border-white/10 rounded-2xl overflow-x-auto no-scrollbar shadow-[0_0_20px_rgba(255,255,255,0.02)] backdrop-blur-md relative z-10">
                    {(
                        [
                            { id: "analytics", icon: BarChart3, label: "Analytics" },
                            { id: "notifications", icon: Bell, label: "Alerts" },
                            { id: "balances", icon: KeyRound, label: "Balances" },
                            { id: "payments", icon: Receipt, label: "Payments" },
                        ] as const
                    ).map(({ id, icon: Icon, label }) => (
                        <button
                            key={id}
                            onClick={() => setActiveView(id as StaffView)}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 capitalize whitespace-nowrap",
                                activeView === id
                                    ? "bg-white text-black shadow-md scale-[1.02]"
                                    : "text-white/50 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                            {id === "notifications" && (
                                <span className="flex w-2 h-2 rounded-full bg-danger ml-1 shadow-[0_0_5px_rgba(244,63,94,0.8)]" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 px-4 mt-6 max-w-2xl mx-auto w-full relative">
                {/* 1. Analytics & Overview */}
                {activeView === "analytics" && (
                    <div className="space-y-6 animation-fade-in relative z-10">
                        <h3 className="text-xl font-bold text-white px-2 tracking-tight">Overview</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-black p-6 rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] flex flex-col justify-between aspect-square group hover:bg-white/5 transition-colors">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-white">24</p>
                                    <p className="text-sm text-white/50 font-medium mt-1">Total Mentors</p>
                                </div>
                            </div>
                            <div className="bg-black p-6 rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] flex flex-col justify-between aspect-square group hover:bg-white/5 transition-colors">
                                <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-full flex items-center justify-center text-primary group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.5)] transition-all">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-white">1,204</p>
                                    <p className="text-sm text-white/50 font-medium mt-1">Total Users</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-primary to-[#1d4ed8] p-6 rounded-3xl shadow-[0_0_40px_rgba(37,99,235,0.3)] border border-primary/50 relative overflow-hidden group">
                            <div className="absolute right-0 top-0 w-32 h-32 bg-white/20 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
                            <div className="flex items-center justify-between relative z-10">
                                <div>
                                    <p className="text-white/80 font-medium mb-1 drop-shadow-sm">Total License Keys Created</p>
                                    <p className="text-5xl font-black text-white tracking-tight drop-shadow-md">856</p>
                                </div>
                                <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                                    <KeyRound className="w-8 h-8 text-white drop-shadow-sm" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-black p-6 rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] relative overflow-hidden">
                            <div className="absolute left-0 bottom-0 w-full h-32 bg-primary/5 blur-[40px] pointer-events-none" />
                            <div className="flex items-center justify-between mb-6 relative z-10">
                                <h4 className="font-bold text-white tracking-tight">User Growth</h4>
                                <TrendingUp className="w-5 h-5 text-primary drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]" />
                            </div>
                            {/* Recharts Area */}
                            <div className="w-full h-48 relative z-10">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={analyticsData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                                            itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                                        />
                                        <Area type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. Notifications */}
                {activeView === "notifications" && (
                    <div className="space-y-4 animation-fade-in relative z-10">
                        <div className="flex items-center justify-between px-2 mb-2">
                            <h3 className="text-xl font-bold text-white tracking-tight">Action Required</h3>
                            <span className="text-sm font-bold text-primary bg-primary/20 border border-primary/30 px-3 py-1 rounded-full">2 Pending</span>
                        </div>

                        {mockNotifications.map((notif) => (
                            <div key={notif.id} className={cn(
                                "p-5 rounded-3xl border transition-all relative overflow-hidden group",
                                notif.pending ? "bg-black border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]" : "bg-black/50 border-white/5 opacity-70"
                            )}>
                                {notif.pending && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}
                                <div className="flex gap-4 relative z-10">
                                    <div className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border",
                                        notif.type === "new_mentor" ? "bg-primary/20 text-primary border-primary/30 shadow-[0_0_10px_rgba(37,99,235,0.2)]" : "bg-danger/20 text-danger border-danger/30 shadow-[0_0_10px_rgba(244,63,94,0.2)]"
                                    )}>
                                        {notif.type === "new_mentor" ? <Users className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between">
                                            <h4 className="font-bold text-white text-base">{notif.title}</h4>
                                            <span className="text-xs text-white/40 whitespace-nowrap font-medium">{notif.time}</span>
                                        </div>
                                        <p className="text-sm text-white/60 mt-1 leading-relaxed">{notif.detail}</p>

                                        {notif.pending && (
                                            <div className="flex gap-2 mt-4">
                                                <Button size="sm" className="h-9 px-4 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 shadow-[0_0_10px_rgba(37,99,235,0.4)] transition-all">Review</Button>
                                                <Button size="sm" variant="outline" className="h-9 px-4 rounded-lg font-bold bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-colors">Dismiss</Button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* 3. Mentor Key Balances */}
                {activeView === "balances" && (
                    <div className="space-y-4 animation-fade-in relative z-10">
                        <div className="flex items-center justify-between px-2 mb-2">
                            <h3 className="text-xl font-bold text-white tracking-tight">Mentor Key Balances</h3>
                        </div>

                        <div className="bg-black rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] overflow-hidden">
                            {mockMentors.map((mentor, index) => (
                                <div key={mentor.id} className={cn(
                                    "p-5 flex items-center justify-between hover:bg-white/5 transition-colors",
                                    index !== mockMentors.length - 1 && "border-b border-white/10"
                                )}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white font-bold border border-white/5">
                                            {mentor.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-white">{mentor.name}</p>
                                            <p className="text-xs text-white/50 font-medium">{mentor.totalCreated} keys lifetime</p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className={cn(
                                            "text-2xl font-black",
                                            mentor.balance <= 5 ? "text-danger drop-shadow-[0_0_5px_rgba(244,63,94,0.5)]" : "text-white drop-shadow-sm"
                                        )}>{mentor.balance}</p>
                                        <p className="text-xs text-white/40 font-bold uppercase tracking-wider">Remaining</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 4. Payment History */}
                {activeView === "payments" && (
                    <div className="space-y-4 animation-fade-in relative z-10 pb-[120px]">
                        <div className="flex items-center justify-between px-2 mb-2">
                            <h3 className="text-xl font-bold text-white tracking-tight">Payment History</h3>
                        </div>

                        <div className="bg-black rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] overflow-hidden">
                            {mockPayments.map((payment, index) => (
                                <div key={payment.id} className={cn(
                                    "p-5 flex items-center gap-4 hover:bg-white/5 transition-colors",
                                    index !== mockPayments.length - 1 && "border-b border-white/10"
                                )}>
                                    <div className={cn(
                                        "w-12 h-12 rounded-full flex items-center justify-center shrink-0 border",
                                        payment.status === "Successful" ? "bg-primary/20 text-primary border-primary/30 shadow-[0_0_10px_rgba(37,99,235,0.1)]" : "bg-danger/20 text-danger border-danger/30 shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                                    )}>
                                        {payment.status === "Successful" ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                                    </div>

                                    <div className="flex-1 flex justify-between items-center">
                                        <div>
                                            <p className="font-bold text-white">{payment.mentorName}</p>
                                            <p className="text-sm text-white/50 font-medium mt-0.5">{payment.date}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-white">{payment.amount}</p>
                                            <p className={cn(
                                                "text-xs font-black uppercase tracking-wider mt-1 drop-shadow-sm",
                                                payment.status === "Successful" ? "text-primary" : "text-danger"
                                            )}>{payment.status}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

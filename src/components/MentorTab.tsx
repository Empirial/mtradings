import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Key, Upload, Users, Eye, EyeOff, Lock, ArrowRight, CreditCard, CheckCircle2 } from "lucide-react";
import tradingBotHero from "@/assets/trading-bot-hero.png";

type DashboardView = "upload" | "keys" | "notifications";
type LoginView = "login" | "register_profile" | "register_payment" | "register_success";

// Mock Data
const mockKeys = [
    { id: "1", key: "MTR-8X91-K29V", status: "Active" },
    { id: "2", key: "MTR-2L44-P01M", status: "Expired" },
    { id: "3", key: "MTR-5B77-Z88Q", status: "Active" },
];

const mockAccounts = [
    { id: "1", name: "John Doe", type: "MT5", server: "Exness-MT5Trial", time: "2h ago" },
    { id: "2", name: "Sarah Smith", type: "MT4", server: "Deriv-Server", time: "5h ago" },
    { id: "3", name: "Mike Johnson", type: "MT5", server: "FBS-Real", time: "1d ago" },
];

export const MentorTab = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginView, setLoginView] = useState<LoginView>("login");

    // Login State
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Registration Profile State
    const [regName, setRegName] = useState("");
    const [regSurname, setRegSurname] = useState("");
    const [regEmail, setRegEmail] = useState("");
    const [regPassword, setRegPassword] = useState("");

    // Dashboard State
    const [activeView, setActiveView] = useState<DashboardView>("upload");
    const [eaName, setEaName] = useState("");
    const [eaVersion, setEaVersion] = useState("");

    // Password visibility UI states
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [showRegPassword, setShowRegPassword] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate login
        if (username && password) {
            setIsLoggedIn(true);
        }
    };

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoginView("register_payment");
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen pb-24 flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-sm bg-black border border-white/10 rounded-3xl p-8 shadow-[0_0_40px_rgba(255,255,255,0.03)] relative overflow-hidden backdrop-blur-xl">

                    {/* 1. Login View */}
                    <AnimatePresence mode="wait">
                        {loginView === "login" && (
                            <motion.div
                                key="login"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flex flex-col items-center mb-8">
                                    <div className="relative mb-4">
                                        <div className="w-24 h-24 rounded-full overflow-hidden bg-black border-2 border-white/10 p-1 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                            <div className="w-full h-full rounded-full overflow-hidden bg-black flex flex-col items-center justify-center">
                                                <img
                                                    src={tradingBotHero}
                                                    alt="Logo"
                                                    className="w-full h-full object-cover opacity-90"
                                                />
                                            </div>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white text-black font-black text-lg w-8 h-8 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.5)] border-2 border-black">
                                            M
                                        </div>
                                    </div>
                                    <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">Mentor Login</h2>
                                    <p className="text-sm text-white/50 mt-1 tracking-wide font-medium">M Tradings.</p>
                                </div>

                                <form onSubmit={handleLogin} className="space-y-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="username" className="text-sm text-white/60">Username / Email</Label>
                                        <Input
                                            id="username"
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder="Enter mentor credentials"
                                            className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2 relative">
                                        <Label htmlFor="password" className="text-sm text-white/60">Password</Label>
                                        <div className="relative">
                                            <Input
                                                id="password"
                                                type={showLoginPassword ? "text" : "password"}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Enter password"
                                                className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 pr-12 transition-colors"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowLoginPassword(!showLoginPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                                            >
                                                {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                    </div>
                                    <Button type="submit" className="w-full h-14 rounded-xl bg-primary text-white hover:bg-primary/90 font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-[1.02] transition-all">
                                        Login
                                    </Button>
                                </form>

                                <div className="mt-6 text-center">
                                    <p className="text-sm text-muted-foreground">Don't have an account?</p>
                                    <button onClick={() => setLoginView("register_profile")} className="mt-2 text-primary font-bold hover:underline transition-all">
                                        Sign up / Become a Mentor
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* 2. Registration: Profile View */}
                        {loginView === "register_profile" && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-6">
                                    <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm">Profile</h2>
                                    <p className="text-sm text-white/50 mt-1">Tell us about yourself.</p>
                                </div>

                                <form onSubmit={handleProfileSubmit} className="space-y-4">
                                    <div className="space-y-1">
                                        <Label className="text-xs text-white/60 uppercase font-bold tracking-wider">Name</Label>
                                        <Input type="text" value={regName} onChange={(e) => setRegName(e.target.value)} required className="h-12 rounded-xl border border-white/10 bg-white/5 text-white focus:border-primary focus:bg-white/10 transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs text-white/60 uppercase font-bold tracking-wider">Surname</Label>
                                        <Input type="text" value={regSurname} onChange={(e) => setRegSurname(e.target.value)} required className="h-12 rounded-xl border border-white/10 bg-white/5 text-white focus:border-primary focus:bg-white/10 transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs text-white/60 uppercase font-bold tracking-wider">Email Address</Label>
                                        <Input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required className="h-12 rounded-xl border border-white/10 bg-white/5 text-white focus:border-primary focus:bg-white/10 transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs text-white/60 uppercase font-bold tracking-wider">Password</Label>
                                        <div className="relative">
                                            <Input
                                                type={showRegPassword ? "text" : "password"}
                                                value={regPassword}
                                                onChange={(e) => setRegPassword(e.target.value)}
                                                required
                                                className="h-12 rounded-xl border border-white/10 bg-white/5 text-white pr-12 focus:border-primary focus:bg-white/10 transition-colors"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowRegPassword(!showRegPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                                            >
                                                {showRegPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex items-center justify-between">
                                        <button type="button" onClick={() => setLoginView("login")} className="text-sm text-white/50 hover:text-white font-medium transition-colors">Back</button>
                                        <Button type="submit" className="h-12 px-6 rounded-xl bg-primary text-white font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]">
                                            Next <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </form>
                            </motion.div>
                        )}

                        {/* 3. Registration: Buy License Keys View (Payment Mockup) */}
                        {loginView === "register_payment" && (
                            <motion.div
                                key="payment"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="w-full text-left mb-6">
                                    <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm">Buy License</h2>
                                    <p className="text-sm text-white/50 mt-1">Select your mentorship plan.</p>
                                </div>

                                <div className="w-full bg-white/5 border border-primary/40 p-6 rounded-2xl relative overflow-hidden mb-8 shadow-[0_0_30px_rgba(37,99,235,0.15)]">
                                    <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Best Value</div>
                                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary mx-auto mb-3">
                                        <Key className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-3xl font-black text-white">R 1,000</h3>
                                    <p className="text-sm font-semibold text-white/60 mt-2">10 license keys for a</p>
                                    <p className="text-sm font-bold text-primary drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]">Lifetime Subscription</p>
                                </div>

                                <div className="w-full">
                                    <Button
                                        onClick={() => setLoginView("register_success")}
                                        className="w-full h-14 rounded-xl bg-primary text-white font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-primary/50"
                                    >
                                        <CreditCard className="w-5 h-5" />
                                        Pay Securely via Gateway
                                    </Button>
                                    <button onClick={() => setLoginView("register_profile")} className="mt-4 text-sm text-white/50 hover:text-white font-medium transition-colors">Wait, go back</button>
                                </div>
                            </motion.div>
                        )}

                        {/* 4. Registration: Success Notification View */}
                        {loginView === "register_success" && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className="flex flex-col items-center text-center py-6"
                            >
                                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-6 shadow-[0_0_30px_rgba(37,99,235,0.3)] border border-primary/30">
                                    <CheckCircle2 className="w-10 h-10 drop-shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
                                </div>
                                <h2 className="text-2xl font-bold text-white drop-shadow-sm mb-4">Application Received</h2>
                                <p className="text-white/60 leading-relaxed mb-8 font-medium">
                                    Your application is currently being reviewed. We will get back to you within 24 hours.
                                </p>
                                <Button
                                    onClick={() => {
                                        setLoginView("login");
                                    }}
                                    className="w-full h-14 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white font-bold text-lg transition-colors"
                                >
                                    Back to Login
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        );
    }

    // Logged in Dashboard
    return (
        <div className="min-h-screen pb-24 flex flex-col">
            {/* Mentor Header */}
            <div className="bg-black px-6 pt-8 pb-4 border-b border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
                        <p className="text-white/50 mt-1 font-medium">Welcome back, Mentor.</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(false)} className="rounded-full hover:bg-transparent">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors">
                            <Lock className="w-5 h-5" />
                        </div>
                    </Button>
                </div>

                {/* Top Navigation Pills */}
                <div className="flex gap-2 p-1 bg-black border border-white/10 rounded-2xl overflow-x-auto no-scrollbar relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.02)] backdrop-blur-md">
                    {(["upload", "keys", "notifications"] as DashboardView[]).map((view) => (
                        <button
                            key={view}
                            onClick={() => setActiveView(view)}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 capitalize whitespace-nowrap",
                                activeView === view
                                    ? "bg-white text-black shadow-md scale-[1.02]"
                                    : "text-white/50 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            {view === "upload" && <Upload className="w-4 h-4" />}
                            {view === "keys" && <Key className="w-4 h-4" />}
                            {view === "notifications" && <Users className="w-4 h-4" />}
                            {view}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 px-4 mt-2">
                {/* Upload EA Details View */}
                {activeView === "upload" && (
                    <div className="bg-black border border-white/10 rounded-3xl p-6 animation-fade-in shadow-[0_0_30px_rgba(255,255,255,0.03)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
                        <h3 className="text-xl font-bold text-white mb-6 tracking-tight relative z-10">Upload EA details</h3>
                        <div className="space-y-6 relative z-10">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label className="text-sm text-white/60">EA Name</Label>
                                    <Input
                                        type="text"
                                        value={eaName}
                                        onChange={(e) => setEaName(e.target.value)}
                                        placeholder="e.g. ULTRON"
                                        className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-sm text-white/60">Version</Label>
                                    <Input
                                        type="text"
                                        value={eaVersion}
                                        onChange={(e) => setEaVersion(e.target.value)}
                                        placeholder="e.g. v1.0"
                                        className="h-14 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-primary focus:bg-white/10 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="w-full h-40 border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                                    <Upload className="w-6 h-6 text-white/60 group-hover:text-primary transition-colors" />
                                </div>
                                <p className="text-sm font-bold text-white">Upload EA File</p>
                                <p className="text-xs text-white/50 mt-1">.ex4 or .ex5 files</p>
                            </div>

                            <Button className="w-full h-14 rounded-xl bg-white/10 text-white hover:bg-white/20 font-bold text-lg mt-2 border border-white/10 transition-colors">
                                Save Changes
                            </Button>
                        </div>
                    </div>
                )}

                {/* Issue, View, Delete Keys View */}
                {activeView === "keys" && (
                    <div className="space-y-4 animation-fade-in relative">
                        <div className="absolute right-0 -top-24 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />

                        <Button className="w-full h-16 rounded-3xl bg-primary text-white font-bold text-lg shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-primary/50 relative z-10">
                            <Plus className="w-6 h-6" />
                            Create Key
                        </Button>

                        <div className="bg-black border border-white/10 rounded-3xl p-6 mt-4 relative z-10 backdrop-blur-xl">
                            <h3 className="text-xl font-bold text-white mb-4 tracking-tight">Past Keys</h3>
                            <div className="space-y-3">
                                {mockKeys.map((item) => (
                                    <div key={item.id} className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between group hover:bg-white/10 transition-colors">
                                        <div>
                                            <p className="font-mono font-bold text-white tracking-wider">{item.key}</p>
                                            <p className={cn("text-xs font-bold mt-1", item.status === "Active" ? "text-primary drop-shadow-[0_0_5px_rgba(37,99,235,0.5)]" : "text-danger drop-shadow-[0_0_5px_rgba(244,63,94,0.5)]")}>{item.status}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all">
                                                <Eye className="w-5 h-5" />
                                            </button>
                                            <button className="w-10 h-10 rounded-full bg-white/5 border border-danger/20 flex items-center justify-center text-danger hover:text-white hover:bg-danger transition-all">
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Client Accounts / Notifications View */}
                {activeView === "notifications" && (
                    <div className="bg-black border border-white/10 rounded-3xl p-6 animation-fade-in shadow-[0_0_30px_rgba(255,255,255,0.03)] pb-[120px]">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white tracking-tight">Clients accounts</h3>
                            <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/30">{mockAccounts.length} New</span>
                        </div>

                        <div className="space-y-4">
                            {mockAccounts.map((account) => (
                                <div key={account.id} className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col gap-3 relative overflow-hidden group hover:bg-white/10 transition-colors">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-white text-lg">{account.name}</p>
                                            <p className="text-sm text-white/50 font-medium">{account.server}</p>
                                        </div>
                                        <span className="text-xs text-white/40">{account.time}</span>
                                    </div>

                                    <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                                        <span className="bg-white/10 px-3 py-1 rounded-md text-xs font-bold text-white/80">
                                            {account.type}
                                        </span>
                                        <span className="bg-primary/20 text-primary px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1.5 border border-primary/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary drop-shadow-[0_0_5px_rgba(37,99,235,1)]" />
                                            New Account
                                        </span>
                                    </div>

                                    {/* Action buttons */}
                                    <div className="absolute inset-y-0 right-0 bg-gradient-to-l from-black via-black/90 to-transparent pl-12 pr-4 flex items-center gap-2 translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                        <Button size="sm" className="rounded-xl h-10 w-24 bg-primary text-white font-bold hover:bg-primary/90 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                                            Add to Bot
                                        </Button>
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

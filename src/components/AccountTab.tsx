import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

type AccountType = "MT5" | "MT4";

interface AccountFormData {
  login: string;
  password: string;
  server: string;
}

export const AccountTab = () => {
  const [accountType, setAccountType] = useState<AccountType>("MT5");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<AccountFormData>({
    login: "",
    password: "",
    server: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving account details:", { accountType, ...formData });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen pb-24"
    >
      {/* Account type tabs */}
      <div className="flex gap-4 p-6">
        {(["MT5", "MT4"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setAccountType(type)}
            className={cn(
              "px-6 py-3 rounded-lg font-semibold tracking-wide transition-all duration-200",
              accountType === type
                ? "bg-foreground text-background"
                : "bg-card text-foreground hover:bg-secondary"
            )}
          >
            {type} ACCOUNT
          </button>
        ))}
      </div>

      {/* Form card */}
      <div className="mx-4 bg-light-card rounded-3xl p-8">
        <h2 className="text-2xl font-bold text-light-card-foreground text-center mb-8">
          {accountType} LOGIN DETAILS
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor="login"
              className="text-sm text-muted-foreground"
            >
              Login
            </Label>
            <Input
              id="login"
              type="text"
              value={formData.login}
              onChange={(e) =>
                setFormData({ ...formData, login: e.target.value })
              }
              placeholder="Enter your login ID"
              className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm text-muted-foreground"
            >
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Enter your password"
                className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-primary pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="server"
              className="text-sm text-muted-foreground"
            >
              Server
            </Label>
            <Input
              id="server"
              type="text"
              value={formData.server}
              onChange={(e) =>
                setFormData({ ...formData, server: e.target.value })
              }
              placeholder="e.g., Exness-MT5Trial9"
              className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-foreground"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg shadow-[0_0_20px_rgba(59,130,246,0.2)]"
          >
            Save {accountType} details
          </Button>

          <div className="pt-4 text-center">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
              Account Name/details sent to the mentor
            </p>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

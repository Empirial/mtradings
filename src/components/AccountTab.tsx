import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type AccountType = "MT5" | "MT4";

interface AccountFormData {
  login: string;
  password: string;
  server: string;
}

export const AccountTab = () => {
  const [accountType, setAccountType] = useState<AccountType>("MT5");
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
    <div className="min-h-screen pb-24">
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
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="Enter your password"
              className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-foreground"
            />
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
            className="w-full h-14 rounded-xl bg-muted text-muted-foreground hover:bg-secondary font-semibold text-base"
          >
            Save {accountType} details
          </Button>
        </form>
      </div>
    </div>
  );
};

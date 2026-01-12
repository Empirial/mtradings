import { Home, User, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavItem = ({ icon, label, active, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center gap-1 p-3 transition-all duration-200",
      active
        ? "bg-muted rounded-full"
        : "text-muted-foreground hover:text-foreground"
    )}
  >
    {icon}
    <span className="text-xs sr-only">{label}</span>
  </button>
);

interface BottomNavigationProps {
  activeTab: "home" | "account" | "help";
  onTabChange: (tab: "home" | "account" | "help") => void;
}

export const BottomNavigation = ({ activeTab, onTabChange }: BottomNavigationProps) => {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-light-card shadow-2xl">
        <NavItem
          icon={<Home className="w-5 h-5" />}
          label="Home"
          active={activeTab === "home"}
          onClick={() => onTabChange("home")}
        />
        <NavItem
          icon={<User className="w-5 h-5" />}
          label="Account"
          active={activeTab === "account"}
          onClick={() => onTabChange("account")}
        />
        <NavItem
          icon={<HelpCircle className="w-5 h-5" />}
          label="Help"
          active={activeTab === "help"}
          onClick={() => onTabChange("help")}
        />
      </div>
    </nav>
  );
};

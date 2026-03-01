import { Home, User, HelpCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: any) => void;
}

const NavItem = ({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 ${active
          ? "bg-foreground text-background shadow-lg scale-110 -translate-y-2"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        }`}
    >
      <div className={`${active ? "scale-110" : ""} transition-transform`}>
        {icon}
      </div>
      <span className={`text-[10px] mt-1 font-medium ${active ? "opacity-100" : "opacity-0 h-0"}`}>
        {label}
      </span>
    </button>
  );
};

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
        <NavItem
          icon={<Lock className="w-5 h-5" />}
          label="Mentor"
          active={activeTab === "mentor"}
          onClick={() => onTabChange("mentor")}
        />
      </div>
    </nav>
  );
};

import { useState } from "react";
import { BottomNavigation } from "@/components/BottomNavigation";
import { HomeTab } from "@/components/HomeTab";
import { AccountTab } from "@/components/AccountTab";
import { HelpTab } from "@/components/HelpTab";

type Tab = "home" | "account" | "help";

const Index = () => {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <div className="min-h-screen bg-background">
      {activeTab === "home" && <HomeTab />}
      {activeTab === "account" && <AccountTab />}
      {activeTab === "help" && <HelpTab />}

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;

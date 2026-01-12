import { useState } from "react";
import { TradingBotCard } from "./TradingBotCard";
import { EASelector } from "./EASelector";
import { Info } from "lucide-react";
import tradingBotHero from "@/assets/trading-bot-hero.png";

const mockEAs = [
  {
    id: "1",
    name: "ULTRON VERSION 1.0",
    daysLeft: 3445,
    thumbnail: tradingBotHero,
  },
];

export const HomeTab = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [selectedEA, setSelectedEA] = useState<string>("1");

  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-card">
          <img
            src={tradingBotHero}
            alt="Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="px-4 py-2 rounded-full bg-light-card">
          <span className="text-sm font-medium text-light-card-foreground">
            Easy kid
          </span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-foreground hover:opacity-80 transition-opacity">
          <Info className="w-6 h-6" />
        </button>
      </header>

      {/* Main bot card */}
      <div className="px-4 mt-2">
        <TradingBotCard
          name="ULTRON VERSION 1.0"
          poweredBy="powered by Robotrader"
          isRunning={isRunning}
          onStart={() => setIsRunning(true)}
          onStop={() => setIsRunning(false)}
          onSymbols={() => console.log("Opening symbols")}
          onDelete={() => console.log("Deleting bot")}
        />
      </div>

      {/* EA Selector */}
      <div className="mt-6">
        <EASelector
          eas={mockEAs}
          selectedId={selectedEA}
          onSelect={setSelectedEA}
          onAddNew={() => console.log("Adding new EA")}
        />
      </div>
    </div>
  );
};

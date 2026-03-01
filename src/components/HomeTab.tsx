import { useState } from "react";
import { TradingBotCard } from "./TradingBotCard";
import { EASelector } from "./EASelector";
import { Info, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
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
  const [hasLicense, setHasLicense] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedEA, setSelectedEA] = useState<string>("1");

  return (
    <div className="min-h-screen pb-32 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-card border-2 border-muted">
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

      <AnimatePresence mode="wait">
        {!hasLicense ? (
          // Initial Page / No License Key State (New User)
          <motion.div
            key="new-user"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col items-center justify-center p-6 mt-12"
          >
            <div className="w-full max-w-sm aspect-[3/4] bg-white rounded-[3rem] border border-border shadow-[0_0_40px_rgba(255,255,255,0.05)] flex flex-col items-center justify-center gap-6 relative overflow-hidden group">
              {/* Background elements */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors pointer-events-none" />

              <button
                onClick={() => setHasLicense(true)}
                className="w-24 h-24 rounded-full bg-background border-4 border-muted flex items-center justify-center text-foreground shadow-lg hover:scale-110 active:scale-95 transition-all group z-10"
              >
                <Plus className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
              <div className="text-center z-10">
                <h2 className="text-2xl font-bold tracking-tight text-black">New User</h2>
                <p className="text-muted-foreground mt-2 font-medium">Add License Key / Robot</p>
              </div>
            </div>
          </motion.div>
        ) : (
          // Specific License Key / Robot State (Old User)
          <motion.div
            key="old-user"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1"
          >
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

            {/* EA Selector (with Plus button inside for another robot) */}
            <div className="mt-6">
              <EASelector
                eas={mockEAs}
                selectedId={selectedEA}
                onSelect={setSelectedEA}
                onAddNew={() => console.log("Adding new EA")}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

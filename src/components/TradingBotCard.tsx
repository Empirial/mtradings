import { useState } from "react";
import { Play, Square, Sparkles, Trash2, ChevronDown, ChevronUp, X } from "lucide-react";
import { cn } from "@/lib/utils";
import tradingBotHero from "@/assets/trading-bot-hero.png";

interface TradingBotCardProps {
  name: string;
  poweredBy: string;
  isRunning?: boolean;
  onStart?: () => void;
  onStop?: () => void;
  onSymbols?: () => void;
  onDelete?: () => void;
}

export const TradingBotCard = ({
  name,
  poweredBy,
  isRunning = false,
  onStart,
  onStop,
  onSymbols,
  onDelete,
}: TradingBotCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative">
      {/* Status bar */}
      {isRunning && (
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between bg-success rounded-t-2xl px-4 py-2">
          <span className="text-sm font-medium text-success-foreground">
            server is online
          </span>
          <button
            onClick={() => setShowDetails(false)}
            className="text-success-foreground hover:opacity-80 transition-opacity"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Main card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bot-card-gradient",
          isRunning && "mt-0 rounded-t-none"
        )}
      >
        {/* Hero image */}
        <div className="relative h-80 overflow-hidden">
          <img
            src={tradingBotHero}
            alt={name}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          
          {/* Overlay content when running */}
          {isRunning && (
            <div className="absolute inset-0 flex flex-col items-center justify-start pt-8 bg-black/40">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                {name}
              </h2>
              <p className="text-sm text-muted-foreground">{poweredBy}</p>
              
              {/* Control overlay */}
              <div className="mt-4 glass-card rounded-xl px-8 py-4">
                <div className="flex items-center gap-8">
                  <button
                    onClick={onStop}
                    className="flex flex-col items-center gap-1 text-danger hover:opacity-80 transition-opacity"
                  >
                    <Square className="w-6 h-6 fill-current" />
                    <span className="text-xs font-medium">STOP</span>
                  </button>
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex flex-col items-center gap-1 text-foreground hover:opacity-80 transition-opacity"
                  >
                    {expanded ? (
                      <ChevronUp className="w-6 h-6" />
                    ) : (
                      <ChevronDown className="w-6 h-6" />
                    )}
                    <span className="text-xs font-medium">
                      {expanded ? "LESS" : "MORE"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Log area */}
              {expanded && (
                <div className="mt-4 mx-4 glass-card rounded-xl p-4 w-[calc(100%-2rem)]">
                  <p className="text-sm text-muted-foreground">
                    ~ Log text will show here during and after the trader is taken &gt;
                  </p>
                  <p className="text-sm text-danger mt-4">
                    This information is temporarily saved.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Carousel dots */}
          <div className="absolute left-4 bottom-4 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-2 h-2 rounded-full",
                  i === 0 ? "bg-foreground" : "bg-muted-foreground/40"
                )}
              />
            ))}
          </div>
        </div>

        {/* Bot info */}
        <div className="px-6 py-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {name}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">{poweredBy}</p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-around px-6 pb-6">
          {isRunning ? (
            <button
              onClick={onStop}
              className="flex flex-col items-center gap-2 text-danger hover:opacity-80 transition-opacity"
            >
              <Square className="w-6 h-6 fill-current" />
              <span className="text-xs font-medium tracking-wide">STOP</span>
            </button>
          ) : (
            <button
              onClick={onStart}
              className="flex flex-col items-center gap-2 text-success hover:opacity-80 transition-opacity"
            >
              <Play className="w-6 h-6 fill-current" />
              <span className="text-xs font-medium tracking-wide">START</span>
            </button>
          )}
          <button
            onClick={onSymbols}
            className="flex flex-col items-center gap-2 text-foreground hover:opacity-80 transition-opacity"
          >
            <Sparkles className="w-6 h-6" />
            <span className="text-xs font-medium tracking-wide">SYMBOLS</span>
          </button>
          <button
            onClick={onDelete}
            className="flex flex-col items-center gap-2 text-foreground hover:opacity-80 transition-opacity"
          >
            <Trash2 className="w-6 h-6" />
            <span className="text-xs font-medium tracking-wide">DELETE</span>
          </button>
        </div>
      </div>
    </div>
  );
};

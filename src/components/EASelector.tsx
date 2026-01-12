import { Plus } from "lucide-react";
import tradingBotHero from "@/assets/trading-bot-hero.png";

interface EA {
  id: string;
  name: string;
  daysLeft: number;
  thumbnail?: string;
}

interface EASelectorProps {
  eas: EA[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onAddNew: () => void;
}

export const EASelector = ({ eas, selectedId, onSelect, onAddNew }: EASelectorProps) => {
  return (
    <div className="bg-light-card rounded-t-3xl px-6 py-8">
      <h3 className="text-lg font-medium text-light-card-foreground mb-6">
        Select an EA to use ...
      </h3>

      <div className="space-y-4">
        {eas.map((ea) => (
          <button
            key={ea.id}
            onClick={() => onSelect(ea.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
              selectedId === ea.id
                ? "border-foreground bg-white shadow-lg"
                : "border-transparent bg-white/60 hover:bg-white hover:shadow-md"
            }`}
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden bg-card">
              <img
                src={ea.thumbnail || tradingBotHero}
                alt={ea.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 text-left">
              <h4 className="font-semibold text-light-card-foreground">
                {ea.name}
              </h4>
              <p className="text-sm text-muted-foreground">
                {ea.daysLeft} days left
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Add new EA button */}
      <button
        onClick={onAddNew}
        className="mt-6 flex items-center justify-center w-14 h-14 rounded-full bg-muted text-muted-foreground hover:bg-secondary transition-colors"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* License notice */}
      <p className="mt-6 text-sm text-muted-foreground text-center">
        You must be having a new licence key
      </p>
    </div>
  );
};

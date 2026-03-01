import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import { motion } from "framer-motion";
import tradingBotHero from "@/assets/trading-bot-hero.png";

const Welcome = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden"
    >
      {/* Background accents using the new Blue & Red palette */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-danger/20 rounded-full blur-3xl pointer-events-none" />

      <div className="z-10 flex flex-col items-center text-center space-y-8 w-full max-w-sm">
        {/* Logo Section */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative"
        >
          <div className="w-32 h-32 rounded-full overflow-hidden bg-white border-4 border-muted p-2 shadow-2xl">
            <div className="w-full h-full rounded-full overflow-hidden bg-background flex items-center justify-center">
              <img
                src={tradingBotHero}
                alt="Logo"
                className="w-full h-full object-cover opacity-90 mix-blend-screen"
              />
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] border-2 border-background">
            M
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4 pt-4"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            M Tradings.
          </h1>
          <p className="text-xl text-muted-foreground font-medium leading-relaxed">
            Mobile Automated<br />Trading System
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-12 w-full"
        >
          <Link to="/app" className="block w-full">
            <Button className="w-full h-16 rounded-2xl bg-primary text-primary-foreground text-lg font-bold shadow-[0_0_30px_rgba(59,130,246,0.25)] hover:scale-105 transition-all duration-300 group flex items-center justify-center gap-2 border-none">
              Get Started
              <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Admin / Staff Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="pt-6 w-full text-center"
        >
          <Link to="/staff" className="text-xs text-muted-foreground hover:text-primary font-medium transition-colors">
            Staff / Admin Login
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Welcome;

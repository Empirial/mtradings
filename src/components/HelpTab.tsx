import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Video } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Why does the app crash every time I press start?",
    answer:
      "This usually happens when your MT4/MT5 credentials are incorrect or the server is unreachable. Please verify your login details and ensure your broker's server is online.",
  },
  {
    question:
      "Why is the app saying Automated Trading is completed but there is no trade active?",
    answer:
      "The bot may have analyzed the market and found no suitable trading opportunities based on its algorithm. This is normal behavior - the bot only trades when conditions match its strategy.",
  },
  {
    question: "Why is the app Not taking or trying to take trades for so long?",
    answer:
      "Market conditions may not be favorable for the bot's trading strategy. The algorithm waits for specific patterns and conditions before entering trades to minimize risk.",
  },
  {
    question: "How do I get the installation video?",
    answer:
      "You can access the installation video by clicking the video icon in the bottom right corner, or contact your mentor for a direct link to the tutorial.",
  },
];

export const HelpTab = () => {
  const [mentorCode, setMentorCode] = useState("");

  const handleVerify = () => {
    console.log("Verifying mentor code:", mentorCode);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen pb-24"
    >
      {/* Header */}
      <div className="bg-background px-6 py-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">Help</h1>
        <p className="text-muted-foreground mt-2">FAQs and Technical Support.</p>
      </div>

      {/* Mentor verification */}
      <div className="mx-4 bg-light-card rounded-3xl p-6">
        <Input
          type="text"
          value={mentorCode}
          onChange={(e) => setMentorCode(e.target.value)}
          placeholder="Mentor verification code"
          className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-foreground"
        />
        <Button
          onClick={handleVerify}
          className="w-full h-14 mt-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
        >
          Verify
        </Button>
      </div>

      {/* FAQs */}
      <div className="mx-4 mt-4 space-y-3">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-light-card rounded-2xl border-0 px-6 overflow-hidden"
            >
              <AccordionTrigger className="py-5 text-left text-light-card-foreground hover:no-underline [&[data-state=open]>svg]:rotate-180">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Submit yours section */}
      <div className="mx-4 mt-8 bg-light-card rounded-3xl p-6">
        <h3 className="text-xl font-bold text-light-card-foreground mb-4">Submit yours</h3>
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Do you have a different question?"
            className="h-14 rounded-xl border-2 border-border bg-white text-light-card-foreground placeholder:text-muted-foreground focus:border-foreground"
          />
          <Button
            className="w-full h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            onClick={() => console.log("Submitting question")}
          >
            Submit
          </Button>
        </div>
      </div>

      {/* Video button */}
      <button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-light-card shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
        <Video className="w-6 h-6 text-muted-foreground" />
      </button>
    </motion.div>
  );
};

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, CheckCircle2, ShieldCheck, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const donationAmounts = [
  { amount: 500, impact: "Supports Awareness Campaigns" },
  { amount: 1000, impact: "Supports Youth Programs" },
  { amount: 2500, impact: "Supports Vocational Training" },
  { amount: 5000, impact: "Supports Community Development" },
];

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | "custom">(1000);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = selectedAmount === "custom" ? parseInt(customAmount) : selectedAmount;
    if (!finalAmount || isNaN(finalAmount) || finalAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    // Razorpay Integration Placeholder
    alert(`Initiating Razorpay payment for ₹${finalAmount}`);
  };

  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-accent/5 py-16 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-accent/30"
          >
            <Heart className="w-10 h-10 text-accent-foreground fill-current" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Make a <span className="text-accent">Donation</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Your contribution empowers us to continue our mission of peace, justice, and community development.
          </motion.p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          <div className="lg:col-span-7">
            <Card className="shadow-xl border-border rounded-2xl overflow-hidden">
              <CardHeader className="bg-secondary/5 border-b border-border p-8">
                <CardTitle className="font-heading text-2xl">Select Donation Amount</CardTitle>
                <CardDescription>Choose an amount or enter a custom one.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleDonate} className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {donationAmounts.map((option) => (
                      <button
                        key={option.amount}
                        type="button"
                        onClick={() => setSelectedAmount(option.amount)}
                        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                          selectedAmount === option.amount 
                            ? "border-primary bg-primary/10 shadow-sm" 
                            : "border-border hover:border-primary/50 hover:bg-secondary/5"
                        }`}
                      >
                        <span className="font-bold text-xl flex items-center">
                          <IndianRupee className="w-4 h-4 mr-1" />
                          {option.amount}
                        </span>
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1 border-t border-border" />
                    <span className="text-muted-foreground text-sm font-medium uppercase">Or Custom Amount</span>
                    <div className="flex-1 border-t border-border" />
                  </div>

                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      type="number"
                      placeholder="Enter amount"
                      className="pl-12 h-14 text-lg bg-secondary/5"
                      value={customAmount}
                      onChange={(e) => {
                        setSelectedAmount("custom");
                        setCustomAmount(e.target.value);
                      }}
                      onFocus={() => setSelectedAmount("custom")}
                    />
                  </div>

                  {selectedAmount !== "custom" && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">Impact: </span>
                        <span className="text-muted-foreground">
                          {donationAmounts.find(d => d.amount === selectedAmount)?.impact}
                        </span>
                      </div>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full h-14 text-lg rounded-full shadow-lg bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-[1.02] transition-transform">
                    Donate Securely
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <Card className="bg-primary/5 border-primary/20 shadow-none">
              <CardContent className="p-8">
                <ShieldCheck className="w-12 h-12 text-primary mb-4" />
                <h3 className="font-heading font-bold text-xl mb-2">100% Secure Payments</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  We process transactions securely using Razorpay. All donations are tax-deductible under section 80G.
                </p>
                <div className="flex items-center gap-4 text-muted-foreground text-sm font-medium">
                  <span className="flex items-center gap-1 border border-border rounded px-2 py-1 bg-background"><IndianRupee className="w-3 h-3"/> UPI</span>
                  <span className="border border-border rounded px-2 py-1 bg-background">Cards</span>
                  <span className="border border-border rounded px-2 py-1 bg-background">NetBanking</span>
                </div>
              </CardContent>
            </Card>

            <div className="bg-secondary/5 p-8 rounded-2xl border border-border">
              <h3 className="font-heading font-bold text-xl mb-4">Why Donate to GPF?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-muted-foreground text-sm leading-relaxed">Direct impact on marginalized communities.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-muted-foreground text-sm leading-relaxed">Transparent financial reporting.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-muted-foreground text-sm leading-relaxed">60+ years of trusted social service.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import Check from "@/constants/icons/Check";
import { db } from "@/services/firebase";
import { Checkout } from "@/services/polar";
import { User } from "@/types";
import { doc, updateDoc } from "firebase/firestore";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

const Pricing = ({ user }: { user: User | null }) => {
  const router = useRouter();
  const checkout = async () => {
    try {
      if (!user) {
        toast.error("You must be logged in to upgrade to Pro.");
        return;
      }
      if (user.isPro) {
        router.push("/dashboard");
      }
      await Checkout().then(async (response) => {
        console.log("Checkout response:", response.status);
        if (response.status === "open") {
          await updateDoc(doc(db, "users", user.id), {
            checkoutId: response.id,
          });
          router.push(response.url);
        }

        if (response.status === "expired") {
          toast.error("Checkout session has expired.");
        }

        if (response.status === "succeeded") {
          toast.success("Checkout already completed.");
        }
      });
    } catch (error) {
      console.log("Checkout error:", error);
    }
  };
  return (
    <section
      id="pricing"
      className="py-20 lg:py-24 bg-gradient-to-br from-amber-50 to-white dark:from-amber-900/20 dark:to-slate-800/50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-500 dark:text-slate-400">
            Choose the plan that's right for your language learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto items-start">
          {/* Hobby Plan */}
          <div className="border bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 rounded-2xl p-8 flex flex-col h-full">
            <h3 className="text-2xl font-bold">Hobby</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              For casual learners starting their journey.
            </p>
            <div className="mt-6">
              <span className="text-4xl font-extrabold">$0</span>
              <span className="text-lg font-medium text-slate-500 dark:text-slate-400">
                {" "}
                / forever
              </span>
            </div>
            <ul className="mt-8 space-y-4 text-slate-600 dark:text-slate-300 flex-grow">
              <li className="flex items-center">
                <Check />
                <span>
                  <span className="font-semibold">3</span> Lesson Generations /
                  Day
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>
                  <span className="font-semibold">5</span> Conversation Sessions
                  / Day
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>Access to 5 Core Languages</span>
              </li>
            </ul>
            <Link
              href="/dashboard"
              className="mt-8 block w-full text-center px-6 py-3 text-sm font-semibold rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white"
            >
              Get Started for Free
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="relative border-2 bg-white dark:bg-slate-800/50 border-primary rounded-2xl p-8 flex flex-col h-full">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-3 py-1 text-sm font-semibold rounded-full shadow-md">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold">Pro</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              For dedicated learners aiming for fluency.
            </p>
            <div className="mt-6">
              <span className="text-4xl font-extrabold">$10</span>
              <span className="text-lg font-medium text-slate-500 dark:text-slate-400">
                {" "}
                / month
              </span>
            </div>
            <ul className="mt-8 space-y-4 text-slate-600 dark:text-slate-300 flex-grow">
              <li className="flex items-center">
                <Check />
                <span>
                  <span className="font-semibold">Unlimited</span> Lesson
                  Generations
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>
                  <span className="font-semibold">Unlimited</span> Conversation
                  Practice
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>
                  Access to <span className="font-semibold">All</span> Languages
                </span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>Voice Input for Conversations</span>
              </li>
              <li className="flex items-center">
                <Check />
                <span>Priority Support</span>
              </li>
            </ul>
            <Button onClick={checkout} className="mt-8">
              Upgrade to Pro
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

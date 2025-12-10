"use client";

import React, { useState } from "react";
import GradientText from "./GradientText";
const faqData = [
  {
    question: "What is Lootgo",
    answer:
      "LootGO is a free walk-to-earn mobile app turning your daily life into a treasure hunt for rewards.",
  },
  {
    question: "What are the blue tickets used for?",
    answer:
      "Blue tickets are raffle ticket rewards given by opening up treasure chests",
  },
  {
    question: "How do I win the raffle prizes?",
    answer:
      "After your tickets are entered and the raffle entry date is closed (the closing time is indicated on the reward’s page), we will do a live drawing for the prizes the following Tuesday at our community call on Twitter",
  },
  {
    question: "When will the prizes be announced?",
    answer:
      "Raffles are drawn live at LootGO’s weekly community calls (usually) on Tuesdays - you can find the link through our Twitter account (https://x.com/lootgo_official) Note: If this is your first time, you will be asked to enter a Twitter or Discord username so we can contact you in both the app and also through social channels.",
  },
];
const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="bg-white/90 dark:bg-black/90 rounded-xl shadow-lg border border-gray-200 dark:border-green-500/60 mb-4 overflow-hidden backdrop-blur-md relative animate-fade-in-up">
      {}
      <div className="absolute inset-0 bg-linear-to-br from-gray-50/50 to-white/30 dark:from-green-400/15 dark:to-green-500/10 rounded-xl pointer-events-none"></div>

      <button
        className="w-full flex justify-between items-center text-left p-6 focus:outline-none hover:bg-gray-50 dark:hover:bg-green-800/30 transition-colors duration-200 relative z-10"
        onClick={onClick}
      >
        <span className="text-lg font-medium text-gray-900 dark:text-green-50">
          {question}
        </span>
        {}
        <svg
          className={`w-6 h-6 text-gray-600 dark:text-green-300 transform transition-transform duration-500 ease-in-out ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        {}
        <div className="p-6 pt-0 relative z-10">
          <p
            className={`text-gray-700 dark:text-green-100 leading-relaxed transition-opacity duration-300 ease-in-out ${
              isOpen ? "opacity-100 delay-200" : "opacity-0"
            }`}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="flex items-center justify-center font-sans p-4 rk:bg-black ">
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-10 ">
          <GradientText
            text="Frequently Asked Questions"
            className="font-bold header-animated"
          />
        </div>
        <div>
          {faqData.map((faq, index) => (
            <AccordionItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleItemClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

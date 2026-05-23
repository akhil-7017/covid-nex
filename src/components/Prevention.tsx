import { useState } from "react";
import { Syringe, Shield, Droplets, MoveHorizontal, Users, Sparkles, HelpCircle } from "lucide-react";
import { PREVENTION_TIPS } from "../data";

export default function Prevention() {
  const [selectedTip, setSelectedTip] = useState<string | null>(null);

  // Safely map iconName strings to verified Lucide components
  const renderTipIcon = (iconName: string) => {
    const iconClass = "h-7 w-7";
    switch (iconName) {
      case "MaskIcon":
        return <Shield className={iconClass} />;
      case "SoapIcon":
        return <Droplets className={iconClass} />;
      case "SpaceIcon":
        return <MoveHorizontal className={iconClass} />;
      case "VaccineIcon":
        return <Syringe className={iconClass} />;
      case "CrowdIcon":
        return <Users className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <section id="prevention" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-blue-100 dark:border-blue-800/30">
            <Sparkles className="h-3.5 w-3.5" />
            Shield Protocols
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
            How to Prevent Infection Spread
          </h2>
          <p className="text-slate-600 dark:text-slate-355 text-base">
            Simple daily habits remain the primary barrier against virus mutations. Educate yourself and follow these high-efficacy guidelines.
          </p>
        </div>

        {/* Prevention Cards Grid with Hover expansion & active click selection */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {PREVENTION_TIPS.map((tip) => {
            const isSelected = selectedTip === tip.id;
            return (
              <div
                key={tip.id}
                id={tip.id}
                onClick={() => setSelectedTip(isSelected ? null : tip.id)}
                className={`relative group rounded-2xl p-6 bg-white dark:bg-slate-900 border transition-all duration-350 cursor-pointer flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                  isSelected
                    ? "border-blue-500 scale-103 shadow-lg dark:border-blue-700 ring-2 ring-blue-100 dark:ring-blue-950/40"
                    : "border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700"
                }`}
              >
                <div>
                  {/* Icon Block */}
                  <div className={`p-3 rounded-xl w-fit mb-5 transition-transform group-hover:scale-110 ${tip.color}`}>
                    {renderTipIcon(tip.iconName)}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight mb-2 leading-tight">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 group-hover:line-clamp-none">
                    {tip.description}
                  </p>
                </div>

                {/* Expanded guidance details block */}
                <div className={`mt-4 border-t border-slate-100 dark:border-slate-800/60 pt-4 transition-all duration-300 ${
                  isSelected ? "block opacity-100 max-h-40" : "hidden opacity-0 max-h-0"
                }`}>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block mb-2">
                    Action Checklist:
                  </span>
                  <ul className="space-y-1.5">
                    {tip.bullets.map((bullet, index) => (
                      <li key={index} className="text-xs font-sans text-slate-605 dark:text-slate-305 flex items-start gap-1.5 font-medium leading-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Action indicator */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[10px] font-sans font-semibold text-slate-400 group-hover:text-blue-500 transition-colors uppercase">
                    {isSelected ? "Hide checklist" : "Click for details"}
                  </span>
                  <HelpCircle className={`h-4 w-4 text-slate-400 group-hover:text-blue-500 transition-transform ${
                    isSelected ? "rotate-180 text-blue-500" : ""
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating recommendation card */}
        <div className="mt-12 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
              Unsure about your immunization or current symptoms?
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-450">
              Run our safe diagnostic checking questionnaire to assess your threat profile in under 2 minutes.
            </p>
          </div>
          <button
            onClick={() => {
              const element = document.getElementById("quiz");
              if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "center" });
              }
            }}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold font-sans tracking-wide active:scale-95 transition-all shadow-md shadow-blue-500/10 shrink-0 cursor-pointer"
          >
            Launch Self-Check Quiz
          </button>
        </div>

      </div>
    </section>
  );
}

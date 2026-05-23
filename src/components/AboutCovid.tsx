import { useState } from "react";
import { 
  Thermometer, Wind, Milestone, EyeOff, VolumeX, Activity, AlertTriangle, 
  ShieldAlert, Clock, ArrowRight, ShieldCheck, HeartPulse, Sparkles 
} from "lucide-react";
import { SYMPTOMS_LIST } from "../data";

export default function AboutCovid() {
  const [activeTab, setActiveTab] = useState<"common" | "moderate" | "critical">("common");
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

  // Icon mapper helper
  const renderSymptomIcon = (iconName: string, isCritical?: boolean) => {
    const defaultClasses = `h-6 w-6 ${isCritical ? "text-rose-500" : "text-blue-500"}`;
    switch (iconName) {
      case "Thermometer":
        return <Thermometer className={defaultClasses} />;
      case "Wind":
        return <Wind className={defaultClasses} />;
      case "Milestone":
        return <Milestone className={defaultClasses} />;
      case "EyeOff":
        return <EyeOff className={defaultClasses} />;
      case "VolumeX":
        return <VolumeX className={defaultClasses} />;
      case "Activity":
        return <Activity className={defaultClasses} />;
      case "AlertTriangle":
        return <AlertTriangle className={defaultClasses} />;
      case "ShieldAlert":
        return <ShieldAlert className={defaultClasses} />;
      case "Clock":
        return <Clock className={`${defaultClasses} animate-spin [animation-duration:8s]`} />;
      default:
        return <HeartPulse className={defaultClasses} />;
    }
  };

  // Dedicated clinical advisory suggestions when symptom cards are selected
  const getAdvisoryText = (symptomName: string) => {
    switch (symptomName) {
      case "High Fever":
        return "Increase intake of refreshing fluids/electrolytes. Use damp cool towels on the forehead. Monitor temperature shifts with an ear or oral thermometer twice daily. Consult a pharmacist regarding anti-pyretic medication if temperature exceeds 101.5°F.";
      case "Dry Cough":
        return "Gargle with lukewarm saline water to reduce throat tightness. Sip herbal warm decaffeinated teas or honey-infused water. Avoid dusty spaces, smoking, or strong commercial air fresheners.";
      case "Chronic Fatigue":
        return "Rest aggressively. Avoid high cardiovascular workouts and respect sleeping patterns. Your body is allocating massive ATP energy resources to build antibody responses.";
      case "Loss of Taste/Smell":
        return "This is a neurological symptom (anosmia) that generally resolves spontaneously in 2-6 weeks. Do not panickingly force deep breathing of volatile chemical oils; try gentle fragrance training with natural lemon or rose hulls instead.";
      case "Sore Throat":
        return "Sip warm liquids and rest your throat from shouting/lengthy talk. Anticeptic medicated throat drops can numb critical soreness. Stay hydrated.";
      case "Body Aches":
        return "Gentle localized warm compress can soothe sore muscles. Rest in high-grade orthopedic alignments. Avoid extreme physical load.";
      case "Shortness of Breath":
        return "CRITICAL PROTOCOL: Sit fully upright. Avoid lying flat. Focus on pursed-lip slow deep breaths. If oxygen saturation falls beneath 93-94%, or breathing restricts spoken word pacing, call emergency services (911) instantly.";
      case "Continuous Chest Pain":
        return "CRITICAL PROTOCOL: Persistent pressure or tight feelings in chest can signify cardiac or pulmonary vascular swelling related to systemic inflammation. Seek emergency medical screening immediately.";
      case "Confusion/Cyanosis":
        return "CRITICAL PROTOCOL: Bluish lips/fingers and lethargy designate heavy hypoxemic breathing failure. This is a severe emergency requiring immediate rescue oxygen treatment. Call 911.";
      default:
        return "Monitor your state carefully, record daily symptom shifts, use a quality pulse oximeter, and consult virtual medical desks for advice.";
    }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid layout splitting About Description and Symptoms Panel */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: What is COVID-19 explanation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-emerald-100 dark:border-emerald-800/30">
              <Sparkles className="h-3.5 w-3.5" />
              Educational Guideline
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
              Understanding the Nature of COVID-19
            </h2>

            <p className="text-slate-650 dark:text-slate-300 leading-relaxed font-sans text-base">
              COVID-19 is an infectious disease triggered by the <strong>SARS-CoV-2</strong> coronavirus. It was first detected in late 2019 and led to an unprecedented global public health response. The pathogen主要是 through microscopic droplets expelled when infected carriers breath, cough, sneeze, or converse.
            </p>

            <p className="text-slate-650 dark:text-slate-300 leading-relaxed font-sans text-base">
              The virus is highly adaptable, leading to mutation variants (Delta, Omicron, and their sublineages) that shift in transmission rates and severity levels. While many individuals display mild-to-moderate symptoms, some suffer heavy viral pneumonia, vascular inflammation, or systemic failures.
            </p>

            {/* Quick Fact Call-out Card */}
            <div className="p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/20 space-y-3">
              <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-bold text-sm">
                <ShieldCheck className="h-5 w-5 text-blue-500" />
                The Incubatory Stage
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Symptoms typically materialize <strong>2 to 14 days</strong> following direct exposure. A high percentage of contagious transmission occurs during the initial presymptomatic or completely asymptomatic stage.
              </p>
            </div>
          </div>

          {/* Right Column: Symptoms interactive Database panel */}
          <div id="symptoms-panel" className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-850 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-md transition-all">
              
              {/* Header inside Panel */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 border-b border-slate-250 dark:border-slate-800 gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sans">
                    Interactive Symptoms Glossary
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Click any symptom card below to review safe, practical medical countermeasures.
                  </p>
                </div>

                {/* Sub Tab Buttons for Severity Selection */}
                <div className="flex bg-slate-200/90 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-300/40 dark:border-slate-750 self-start sm:self-center">
                  {(["common", "moderate", "critical"] as const).map((tab) => (
                    <button
                      key={tab}
                      id={`symptom-tab-${tab}`}
                      onClick={() => {
                        setActiveTab(tab);
                        setSelectedSymptom(null); // Reset detail text view on tab swap
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all capitalize cursor-pointer ${
                        activeTab === tab
                          ? tab === "critical"
                            ? "bg-rose-500 text-white shadow-sm"
                            : "bg-blue-600 text-white shadow-sm"
                          : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Symptoms Grid block */}
              <div className="grid sm:grid-cols-3 gap-4 pt-5">
                {SYMPTOMS_LIST.find((cat) => cat.type === activeTab)?.items.map((sym) => {
                  const isSelected = selectedSymptom === sym.name;
                  return (
                    <button
                      key={sym.name}
                      id={`symptom-item-${sym.name.replace(/\s+/g, '-').toLowerCase()}`}
                      onClick={() => setSelectedSymptom(isSelected ? null : sym.name)}
                      className={`p-4 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between h-36 ${
                        isSelected
                          ? activeTab === "critical"
                            ? "bg-rose-50/70 border-rose-400 ring-2 ring-rose-200 dark:bg-rose-950/20 dark:border-rose-900"
                            : "bg-blue-50/70 border-blue-400 ring-2 ring-blue-200 dark:bg-blue-950/20 dark:border-blue-900"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm"
                      } cursor-pointer`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className={`p-1.5 rounded-lg ${
                            activeTab === "critical" 
                              ? "bg-rose-100 dark:bg-rose-950/50" 
                              : "bg-blue-100 dark:bg-blue-950/50"
                          }`}>
                            {renderSymptomIcon(sym.iconName, activeTab === "critical")}
                          </div>
                          {sym.critical && (
                            <span className="text-[9px] font-extrabold uppercase bg-rose-500 text-white px-1.5 py-0.5 rounded-md leading-none animate-pulse">
                              Urgent
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-3 font-sans leading-tight">
                          {sym.name}
                        </h4>
                      </div>
                      
                      <span className="text-[10px] font-sans font-semibold text-slate-400 flex items-center justify-between w-full mt-2">
                        {isSelected ? "Contract suggestions" : "Click to examine"}
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Detail Box */}
              <div className="mt-5 transition-all duration-300">
                {selectedSymptom ? (
                  <div className={`p-4 rounded-xl border animate-fade-in ${
                    activeTab === "critical" 
                      ? "bg-rose-100/40 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/30 text-rose-900 dark:text-rose-355" 
                      : "bg-blue-100/40 dark:bg-blue-950/10 border-blue-250 dark:border-blue-900/30 text-blue-900 dark:text-blue-355"
                  }`}>
                    <h5 className="text-xs font-extrabold uppercase font-mono tracking-wider flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                      Clinical Countermeasure Suggestion
                    </h5>
                    <p className="text-sm font-sans font-medium text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                      {getAdvisoryText(selectedSymptom)}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/30 dark:bg-slate-900/20 text-center">
                    <p className="text-xs font-sans text-slate-500 dark:text-slate-400 italic">
                      Choose any primary symptom above to read safe self-management guidelines and emergency alerts.
                    </p>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

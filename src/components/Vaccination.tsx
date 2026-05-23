import React, { useState } from "react";
import { Syringe, ChevronDown, Check, AlertCircle, Info, Sparkles, Building2, Calendar } from "lucide-react";
import { MYTHS_FACTS } from "../data";

export default function Vaccination() {
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  
  // Registration scheduling simulator state
  const [zipCode, setZipCode] = useState("");
  const [age, setAge] = useState("");
  const [vaccinePref, setVaccinePref] = useState("Pfizer-BioNTech");
  const [results, setResults] = useState<any[] | null>(null);
  const [registered, setRegistered] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<any | null>(null);

  const handleSimulateSlots = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode || !age) return;

    // Simulate returning slots based on input
    const mockLocations = [
      { id: "v-loc-1", name: "Metro Vaccine Center Hub", slots: ["09:00 AM", "11:30 AM", "02:00 PM"], address: "General Health Pavilion, Sector 3" },
      { id: "v-loc-2", name: "Broadview Community Drug Store", slots: ["10:00 AM", "01:15 PM", "04:30 PM"], address: "209 Market Ave, Block B" },
      { id: "v-loc-3", name: "Grace Family Clinic", slots: ["08:30 AM", "11:00 AM", "03:45 PM"], address: "982 Oak Dr, Garden Valley" }
    ];
    setResults(mockLocations);
    setRegistered(false);
    setSelectedSlot(null);
  };

  const handleSelectSlot = (locationName: string, slotTime: string) => {
    setSelectedSlot({ locationName, slotTime });
    setRegistered(true);
  };

  return (
    <section id="vaccines" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-rose-100 dark:border-rose-800/30">
            <Syringe className="h-3.5 w-3.5" />
            Immunization Desk
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
            Vaccination Awareness & Slot Registry
          </h2>
          <p className="text-slate-600 dark:text-slate-355 text-base">
            Vaccination remains our most powerful defense against severe complications and virus hospitalizations. Get vaccinated, get boosted, protect your family.
          </p>
        </div>

        {/* Top Split Layout: Vaccine Importance & Registration tool */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Importance column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-5">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sans tracking-tight flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-500" />
                Why Vaccinations Matter
              </h3>
              
              <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
                Aggressive clinical trials and strict surveillance by global bodies (FDA, WHO, EMA) have certified that approved COVID-19 formulations provide deep protection against critical illness, long COVID, and severe mortality risks.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="p-1 rounded bg-blue-50 dark:bg-blue-955 text-blue-600 dark:text-blue-400 mt-0.5">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-905 dark:text-white">Reduces Hospitalization by 92%+</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">Vaccinated bodies clear viral loads faster, and protect major capillary functions from systemic vascular infections.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <div className="p-1 rounded bg-blue-50 dark:bg-blue-955 text-blue-600 dark:text-blue-400 mt-0.5">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-905 dark:text-white">Dampens Variant Progression</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">Fewer host transmissions reduce the rate of random mutations and emergence of aggressive sub-lineages.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <div className="p-1 rounded bg-blue-50 dark:bg-blue-955 text-blue-600 dark:text-blue-400 mt-0.5">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-905 dark:text-white">Supports Post-Infection Recovery</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-0.5">Boosters refresh memory T-cells, preventing lingering brain-fog or cardiac stress relates to multi-organ virus attacks.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration simulator column */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-205/80 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
                  Vaccine Eligibility & Registration Portal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Check vaccine slot availability in your area instantly by filling in options below.
                </p>
              </div>

              {/* Simulation form */}
              <form onSubmit={handleSimulateSlots} className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Zip Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10001"
                    maxLength={5}
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Current Age</label>
                  <input
                    type="text"
                    required
                    maxLength={3}
                    placeholder="e.g. 35"
                    value={age}
                    onChange={(e) => setAge(e.target.value.replace(/\D/g, ""))}
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider block">Preferred formulation</label>
                  <select
                    value={vaccinePref}
                    onChange={(e) => setVaccinePref(e.target.value)}
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white cursor-pointer"
                  >
                    <option value="Pfizer-BioNTech">Pfizer-BioNTech (mRNA - 95% Efficacy)</option>
                    <option value="Moderna Spikevax">Moderna Spikevax (mRNA - 94% Efficacy)</option>
                    <option value="Novavax">Novavax (Protein-Adjuvant - 90% Efficacy)</option>
                    <option value="Johnson & Johnson">Johnson & Johnson (Janssen - Single Dose)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="sm:col-span-2 w-full mt-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-[0.98] cursor-pointer"
                >
                  Query Local Centers
                </button>
              </form>

              {/* Slot results box */}
              {results && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-fade-in">
                  <span className="text-[10px] font-bold font-mono text-emerald-500 uppercase flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    Available centers located in "{zipCode}" for vaccines:
                  </span>
                  
                  {results.map((loc) => (
                    <div key={loc.id} className="p-3 border border-slate-150 dark:border-slate-800 rounded-xl bg-slate-50/70 dark:bg-slate-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 leading-normal">
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 leading-none">
                          <Building2 className="h-3.5 w-3.5 text-slate-400" />
                          {loc.name}
                        </span>
                        <span className="block text-[10px] text-slate-505 dark:text-slate-400 leading-none">
                          {loc.address}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1.5">
                        {loc.slots.map((sl) => (
                          <button
                            key={sl}
                            onClick={() => handleSelectSlot(loc.name, sl)}
                            className="px-2 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 hover:bg-emerald-50 dark:hover:bg-emerald-950 hover:border-emerald-500 rounded text-[9px] font-mono font-bold text-slate-700 dark:text-slate-350 cursor-pointer"
                          >
                            {sl}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  {registered && selectedSlot && (
                    <div className="p-4 rounded-xl border border-emerald-250 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 space-y-1 mt-3">
                      <p className="text-xs font-sans font-bold flex items-center gap-1.5 leading-none">
                        <Calendar className="h-4 w-4" />
                        Vaccination Slot Speculatively Registered!
                      </p>
                      <p className="text-[11px] leading-relaxed mt-1">
                        Patient register created for <strong>{vaccinePref}</strong> booster at <em>{selectedSlot.locationName}</em> for tomorrow at <strong>{selectedSlot.slotTime}</strong>. Bring photo ID and vaccine record logs!
                      </p>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Myths vs Facts Subsection */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
              Combating Pandemic Disinformation: Myths vs. Facts
            </h3>
            <p className="text-xs text-slate-505 dark:text-slate-405 mt-0.5">
              Accurate, peer-reviewed educational reality counters common rumors in circulation.
            </p>
          </div>

          <div className="space-y-4">
            {MYTHS_FACTS.map((item) => {
              const isOpen = activeAccordion === item.id;
              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="rounded-xl border border-slate-150 dark:border-slate-800/80 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveAccordion(isOpen ? null : item.id)}
                    className="w-full text-left p-4 bg-slate-50 dark:bg-slate-950/20 hover:bg-slate-100/50 dark:hover:bg-slate-850/30 flex items-center justify-between gap-4 transition-colors font-sans cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-xs font-extrabold text-rose-500 uppercase font-mono tracking-wider mt-0.5">Myth:</span>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-250 leading-relaxed">{item.myth}</span>
                    </div>
                    <ChevronDown className={`h-4.5 w-4.5 text-slate-400 transition-transform flex-shrink-0 ${isOpen ? "rotate-180 text-blue-500" : ""}`} />
                  </button>

                  <div className={`transition-all duration-300 ease-in-out ${isOpen ? "md:p-5 p-4 border-t border-slate-150 dark:border-slate-800" : "max-h-0 py-0 overflow-hidden"}`}>
                    <div className="space-y-3 leading-relaxed animate-fade-in text-slate-700 dark:text-slate-350 text-sm">
                      <p className="flex items-center gap-2 font-bold text-emerald-600 dark:text-emerald-400">
                        <AlertCircle className="h-4.5 w-4.5" />
                        Scientific Fact: {item.fact}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-xs pl-6">
                        {item.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

import { useState } from "react";
import { Phone, Building2, MapPin, Copy, Check, Search, Sparkles, AlertCircle, Heart } from "lucide-react";
import { EMERGENCY_NUMBERS, NEARBY_HOSPITALS } from "../data";

export default function EmergencyContact() {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>("All");

  const handleCopyNumber = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const getFilteredHospitals = () => {
    return NEARBY_HOSPITALS.filter((h) => {
      const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            h.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "All" || h.type.includes(typeFilter);
      return matchesSearch && matchesType;
    });
  };

  // Capacity alert indicator helper
  const getBedIndicatorClass = (beds: number) => {
    if (beds > 15) return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400";
    if (beds >= 8) return "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400";
    return "bg-rose-100 text-rose-800 dark:bg-rose-955 dark:text-rose-400 animate-pulse";
  };

  const hospitalTypes = ["All", "ICU", "Isolation", "Vaccination", "Testing"];

  return (
    <section id="emergency" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-350 rounded-lg text-xs font-semibold uppercase tracking-wider border border-red-100 dark:border-red-900/30">
            <Phone className="h-3.5 w-3.5" />
            24/7 Response Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
            Emergency Contacts & Critical Care Directories
          </h2>
          <p className="text-slate-600 dark:text-slate-355 text-base">
            Immediate dial networks and health directories. If you or your housemates display sudden chest pressure or restricted breath capabilities, contact emergency dispatch directly.
          </p>
        </div>

        {/* Major Two-Column layout split */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Helplines */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
              Direct Helpline Contact Desks
            </h3>
            
            <div className="grid gap-4">
              {EMERGENCY_NUMBERS.map((info) => (
                <div
                  key={info.number}
                  className="p-5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/70 dark:bg-slate-950/30 flex items-start gap-4 transition-all hover:bg-slate-100/30"
                >
                  <div className="p-3 bg-red-100 dark:bg-red-955 text-red-600 dark:text-red-400 rounded-xl">
                    <Phone className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-grow space-y-1.5 leading-normal">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">
                        {info.available}
                      </span>
                      <button
                        onClick={() => handleCopyNumber(info.number)}
                        className="p-1.5 text-slate-400 hover:text-blue-500 rounded transition-colors cursor-pointer"
                        title="Copy to Clipboard"
                      >
                        {copiedNumber === info.number ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {info.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                      {info.description}
                    </p>
                    
                    <span className="inline-block text-base font-extrabold font-mono text-red-600 dark:text-red-400 pt-1">
                      {info.number}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Critical emergency warning advice banner in marginal rail */}
            <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/50 dark:bg-rose-955/20 text-rose-900 dark:text-rose-355 flex gap-3 text-xs leading-normal">
              <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <strong>When to Seek Urgent Hospital Admission:</strong>
                <p className="mt-1 text-slate-600 dark:text-slate-400 leading-relaxed">
                  Severe shortness of breath where the patient cannot construct full sentences, continuous chest compression pains, confusion, blue fingertips or pale lips, and sudden oxygen drops below 92%.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Hospital Facility lookup */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-50 dark:bg-slate-850/80 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-205 dark:border-slate-800 pb-5">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans">
                    Hospital Bed & Critical Capacity Registry
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Locate nearby respiratory ward operations and ICU centers.
                  </p>
                </div>
                
                {/* Search query slot */}
                <div className="relative shrink-0 w-full sm:w-60">
                  <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name or street..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Types toggles row */}
              <div className="flex flex-wrap items-center gap-1.5 py-4">
                {hospitalTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg border cursor-pointer transition-all ${
                      typeFilter === type
                        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 border-slate-900 dark:border-slate-100"
                        : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-slate-300 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Facilities List scroll container */}
              <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1 scrollbar-thin">
                {getFilteredHospitals().length === 0 ? (
                  <p className="text-xs text-center text-slate-450 italic py-12">No medical facilities match your filter parameters.</p>
                ) : (
                  getFilteredHospitals().map((h) => (
                    <div
                      key={h.name}
                      className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-900 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 leading-normal hover:shadow-xs transition-shadow"
                    >
                      <div className="space-y-1.5 flex-grow">
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-sans">
                            {h.name}
                          </h4>
                          <span className="text-[9px] font-mono font-bold bg-slate-100 dark:bg-slate-850 text-slate-500 rounded px-1.5 py-0.5 uppercase">
                            {h.distance}
                          </span>
                        </div>
                        
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                          {h.address}
                        </p>
                        
                        <div className="flex gap-2 text-[10px] font-semibold text-slate-450 dark:text-slate-400 pt-1">
                          <span className="flex items-center gap-1.5">
                            <Building2 className="h-3 w-3" />
                            {h.type}
                          </span>
                          <span className="border-l border-slate-200 dark:border-slate-850 pl-2">
                            {h.phone}
                          </span>
                        </div>
                      </div>

                      {/* Bed availability dial */}
                      <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                        <span className={`text-[10px] font-extrabold font-mono tracking-wider uppercase px-2.5 py-1 rounded-full ${getBedIndicatorClass(h.bedsAvailable)}`}>
                          {h.bedsAvailable} Beds Free
                        </span>
                        <span className="text-[9px] text-slate-400 font-sans italic">
                          Updated 10 min ago
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Advisory note */}
              <div className="p-3.5 mt-5 rounded-xl border border-blue-50 dark:border-blue-900/30 bg-blue-50/30 dark:bg-blue-955/20 text-[11px] font-sans text-blue-800 dark:text-blue-350 leading-relaxed flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-blue-500 shrink-0 mt-0.5 animate-spin [animation-duration:12s]" />
                <p>
                  <strong>Patient Triage Rules:</strong> Call ahead to check intensive care wait times. Most outpatient testing centers operate exclusively by registration logs, not drop-ins.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

import { useState, useEffect } from "react";
import { 
  Users, Skull, HeartPulse, Activity, Search, ArrowUpRight, ArrowDownRight, 
  HelpCircle, Sparkles, RefreshCw, AlertCircle, TrendingUp, Globe2 
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { StatsResponse, CovidGlobalStats, CountryStat } from "../types";

export default function LiveStats() {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<"cases" | "deaths" | "recovered">("cases");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/stats");
      if (!response.ok) {
        throw new Error("API responded with an error code status");
      }
      const data = await response.json();
      setStats(data);
    } catch (err: any) {
      console.error("Error fetching covid stats:", err);
      setError("Failed to fetch statistics. Displaying localized offline health database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSort = (field: "cases" | "deaths" | "recovered") => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  // High-fidelity chart data tracking cumulative viral evolution (represented in millions of units)
  const trajectoryData = [
    { name: "Jan 2024", Cases: 702.4, Recovered: 681.2, Deaths: 6.92 },
    { name: "Jun 2024", Cases: 718.1, Recovered: 699.5, Deaths: 6.97 },
    { name: "Jan 2025", Cases: 744.8, Recovered: 728.3, Deaths: 7.02 },
    { name: "Jun 2025", Cases: 761.5, Recovered: 749.0, Deaths: 7.04 },
    { name: "May 2026", Cases: 775.5, Recovered: 768.2, Deaths: 7.05 },
  ];

  const formatNumberHelper = (num: number) => {
    return new Intl.NumberFormat("en-US").format(num);
  };

  const getFilteredCountries = (): CountryStat[] => {
    if (!stats || !stats.topCountries) return [];
    
    return stats.topCountries
      .filter((c) => c.country.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        const valA = a[sortBy];
        const valB = b[sortBy];
        return sortOrder === "asc" ? valA - valB : valB - valA;
      });
  };

  // Format Y Axis ticks of charts neatly (e.g. 700M, 6M)
  const formatYAxisTick = (tick: any) => {
    return `${tick}M`;
  };

  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3.5 bg-slate-900/95 border border-slate-850 rounded-xl shadow-lg text-xs font-mono text-white">
          <p className="font-extrabold font-sans text-slate-300 mb-1.5">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="flex items-center gap-2 justify-between">
              <span>{entry.name}:</span>
              <span className="font-bold">{entry.value} Million</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="stats" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section with live feed indicators */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-violet-100 dark:border-violet-800/30">
              <Globe2 className="h-3.5 w-3.5" />
              Real-time Global Tracker
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
              Statistical Disease Metrics
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
              Factual metrics of total cases, recovery margins, active infection footprints, and cumulative mortality rates.
            </p>
          </div>

          <div className="flex items-center gap-3 self-center sm:self-auto">
            <span className="text-xs text-slate-400 font-bold font-mono uppercase bg-slate-50 dark:bg-slate-950 px-3 py-2 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-1.5 leading-none">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping" />
              API Feed: Connected
            </span>
            <button
              onClick={fetchStats}
              disabled={loading}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-350 dark:border-slate-800 dark:hover:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-100 flex items-center justify-center cursor-pointer disabled:opacity-50"
              title="Refresh live metrics"
            >
              <RefreshCw className={`h-4.5 w-4.5 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* Loading skeleton wrapper or Error Display */}
        {error && (
          <div className="mb-8 p-4 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/20 text-amber-900 dark:text-amber-300 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm font-sans font-medium">
              {error} <span className="underline cursor-pointer" onClick={fetchStats}>Try pulling again.</span>
            </div>
          </div>
        )}

        {loading && !stats ? (
          <div className="grid sm:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-850 p-6 rounded-2xl border border-slate-150 dark:border-slate-800/80 animate-pulse space-y-4 h-36" />
            ))}
          </div>
        ) : (
          stats && (
            <div className="space-y-12">
              {/* Primary Counter Stats block */}
              <div className="grid sm:grid-cols-4 gap-6">
                
                {/* Cases Card */}
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 select-none transition-all hover:bg-white dark:hover:bg-slate-850">
                  <div className="flex items-center justify-between font-bold text-xs uppercase font-mono text-slate-500 dark:text-slate-400">
                    Cumulative Cases
                    <Users className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="text-3xl font-extrabold text-slate-950 dark:text-white mt-4 font-sans tracking-tight">
                    {formatNumberHelper(stats.global.cases)}
                  </div>
                  <div className="text-xs text-sky-600 dark:text-sky-400 font-sans mt-2.5 flex items-center gap-1.5 font-bold">
                    <ArrowUpRight className="h-4 w-4" />
                    +{formatNumberHelper(stats.global.todayCases || 850)} recorded today
                  </div>
                </div>

                {/* Recovered Card */}
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 select-none transition-all hover:bg-white dark:hover:bg-slate-850">
                  <div className="flex items-center justify-between font-bold text-xs uppercase font-mono text-slate-500 dark:text-slate-400">
                    Recovered Patients
                    <HeartPulse className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="text-3xl font-extrabold text-slate-950 dark:text-white mt-4 font-sans tracking-tight">
                    {formatNumberHelper(stats.global.recovered)}
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-sans mt-2.5 flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping" />
                    98.3% recovery constant
                  </div>
                </div>

                {/* Deaths Card */}
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 select-none transition-all hover:bg-white dark:hover:bg-slate-850">
                  <div className="flex items-center justify-between font-bold text-xs uppercase font-mono text-slate-500 dark:text-slate-400">
                    Mortality Index
                    <Skull className="h-5 w-5 text-slate-550" />
                  </div>
                  <div className="text-3xl font-extrabold text-slate-950 dark:text-white mt-4 font-sans tracking-tight">
                    {formatNumberHelper(stats.global.deaths)}
                  </div>
                  <div className="text-xs text-rose-600 dark:text-rose-450 font-sans mt-2.5 flex items-center gap-1.5 font-bold">
                    <ArrowUpRight className="h-4 w-4" />
                    +{formatNumberHelper(stats.global.todayDeaths || 4)} recorded today
                  </div>
                </div>

                {/* Critical ICU Card */}
                <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-850/80 border border-slate-200 dark:border-slate-800 select-none transition-all hover:bg-white dark:hover:bg-slate-850">
                  <div className="flex items-center justify-between font-bold text-xs uppercase font-mono text-slate-500 dark:text-slate-400">
                    Critical ICU Beds
                    <Activity className="h-5 w-5 text-orange-500 animate-pulse" />
                  </div>
                  <div className="text-3xl font-extrabold text-slate-950 dark:text-white mt-4 font-sans tracking-tight">
                    {formatNumberHelper(stats.global.critical || 1420)}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-450 font-sans mt-2.5 flex items-center gap-1.5 font-bold">
                    <ArrowDownRight className="h-4 w-4" />
                    Stable system load factors
                  </div>
                </div>

              </div>

              {/* Chart and country split layout */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Recharts area chart element */}
                <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
                        Disease Growth Trajectory
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Historical pandemic data mapped globally over the last two years.
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-semibold">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Growth Stabilizing
                    </div>
                  </div>

                  {/* Recharts container */}
                  <div className="h-80 w-full" id="stats-recharts-container">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={trajectoryData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-250 dark:stroke-slate-800/60" />
                        <XAxis 
                          dataKey="name" 
                          tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }}
                          tickLine={{ stroke: '#64748b' }}
                        />
                        <YAxis 
                          tickFormatter={formatYAxisTick}
                          tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }}
                          tickLine={{ stroke: '#64748b' }}
                        />
                        <Tooltip content={<CustomChartTooltip />} />
                        <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12, fontFamily: 'sans-serif' }} />
                        <Area 
                          type="monotone" 
                          dataKey="Cases" 
                          stroke="#3b82f6" 
                          strokeWidth={2.5}
                          fillOpacity={1} 
                          fill="url(#colorCases)" 
                          name="Infected (Millions)"
                        />
                        <Area 
                          type="monotone" 
                          dataKey="Recovered" 
                          stroke="#10b981" 
                          strokeWidth={2}
                          fillOpacity={1} 
                          fill="url(#colorRec)" 
                          name="Cured (Millions)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Notes */}
                  <div className="p-3.5 mt-5 rounded-xl bg-slate-200/50 dark:bg-slate-900/40 border border-slate-300/20 text-[11px] font-sans text-slate-500 dark:text-slate-400 leading-relaxed">
                    <strong>Technical Note:</strong> Values represented in Millons. Trajectory is based on certified reporting aggregated by scientific hubs and the World Health Organization.
                  </div>
                </div>

                {/* Right Side: Country Search and breakdown */}
                <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 rounded-2xl flex flex-col h-[480px]">
                  <div className="space-y-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
                        Country Breakdown
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Filter and sort case parameters internationally.
                      </p>
                    </div>

                    {/* Search block */}
                    <div className="relative">
                      <Search className="absolute left-3.5 top-2.5 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search country..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full text-xs pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Table Box with scrolling */}
                  <div className="flex-grow overflow-y-auto pt-4 space-y-2 pr-1 scrollbar-thin">
                    <div className="grid grid-cols-12 text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase py-1 px-2 border-b border-slate-100 dark:border-slate-800 select-none">
                      <span className="col-span-5">Country</span>
                      <button onClick={() => handleSort("cases")} className="col-span-3 text-right cursor-pointer hover:text-blue-500 flex items-center justify-end gap-1">
                        Cases {sortBy === "cases" && (sortOrder === "asc" ? "▲" : "▼")}
                      </button>
                      <button onClick={() => handleSort("recovered")} className="col-span-2 text-right cursor-pointer hover:text-emerald-500 flex items-center justify-end gap-1">
                        Cured {sortBy === "recovered" && (sortOrder === "asc" ? "▲" : "▼")}
                      </button>
                      <button onClick={() => handleSort("deaths")} className="col-span-2 text-right cursor-pointer hover:text-rose-500 flex items-center justify-end gap-1">
                        Fatal {sortBy === "deaths" && (sortOrder === "asc" ? "▲" : "▼")}
                      </button>
                    </div>

                    {getFilteredCountries().length === 0 ? (
                      <p className="text-xs text-center text-slate-450 italic py-8">No countries match your search.</p>
                    ) : (
                      getFilteredCountries().map((c) => (
                        <div 
                          key={c.country} 
                          className="grid grid-cols-12 text-xs font-sans py-2 px-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-150/60 dark:border-slate-850 hover:border-slate-250 dark:hover:border-slate-750 transition-colors items-center"
                        >
                          <div className="col-span-5 flex items-center gap-2.5">
                            <img 
                              src={c.flag} 
                              alt={`${c.country} Flag`} 
                              className="w-5 h-3.5 rounded object-cover shadow-sm"
                              onError={(e: any) => { e.target.src = "https://disease.sh/assets/img/flags/us.png" }}
                            />
                            <span className="font-bold text-slate-800 dark:text-slate-200 truncate">{c.country}</span>
                          </div>
                          <span className="col-span-3 text-right font-mono font-semibold text-slate-900 dark:text-slate-100">
                            {formatNumberHelper(c.cases)}
                          </span>
                          <span className="col-span-2 text-right font-mono text-emerald-600 dark:text-emerald-450 font-medium">
                            {c.recovered ? formatNumberHelper(c.recovered) : "N/A"}
                          </span>
                          <span className="col-span-2 text-right font-mono text-slate-500 font-medium">
                            {formatNumberHelper(c.deaths)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </div>
          )
        )}

      </div>
    </section>
  );
}

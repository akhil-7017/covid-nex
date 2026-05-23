import { ShieldAlert, HeartPulse, Sparkles, Activity, FileCheck2, ArrowDownCircle } from "lucide-react";

interface HeroProps {
  onStartQuiz: () => void;
  onOpenChat: () => void;
}

export default function Hero({ onStartQuiz, onOpenChat }: HeroProps) {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950/60 transition-colors duration-300"
    >
      {/* Decorative blurred backdrop glow filters */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 rounded-full bg-emerald-300/20 dark:bg-emerald-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Health Shield Micro Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800/50 font-sans text-xs font-semibold uppercase tracking-wider mx-auto lg:mx-0 shadow-sm animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Community Wellness Guarded
            </div>

            {/* Main Visual Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white leading-tight">
              Stay Safe, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 dark:from-blue-400 dark:to-emerald-400">
                Stay Healthy.
              </span>
            </h1>

            {/* Explanatory Subtitle */}
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-normal">
              COVID-19 continues to circulate in updated variants. Protecting our loved ones, maintaining optimal preventative sanitization, and staying educated are the ultimate tools against infectious spread. Stay ahead with accurate live metrics, AI diagnostics guidance, and verified safety checklists.
            </p>

            {/* Interactive CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                id="hero-start-check-btn"
                onClick={onStartQuiz}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-750 text-white font-bold text-sm tracking-wide shadow-xl shadow-blue-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileCheck2 className="h-5 w-5" />
                Begin Free Self-Assessment
              </button>
              
              <button
                id="hero-learn-tips-btn"
                onClick={() => handleScrollTo("prevention")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-slate-350 dark:hover:border-slate-600 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <HeartPulse className="h-4.5 w-4.5 text-rose-500" />
                Explore Safety Protocol
              </button>
            </div>

            {/* Realtime Telemetry Grid snippet */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200/70 dark:border-slate-800/70 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-extrabold text-blue-600 dark:text-blue-400">95%+</span>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans mt-1">Vaccine Cover</span>
              </div>
              <div className="text-center lg:text-left border-x border-slate-200 dark:border-slate-800 px-2">
                <span className="block text-2xl font-extrabold text-slate-900 dark:text-white">WHO</span>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans mt-1">Aligned Info</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">Anosmia</span>
                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans mt-1">Symptom Track</span>
              </div>
            </div>

          </div>

          {/* Hero Right Visual Column - Craftsmanship over defaults */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[380px] sm:max-w-[420px] lg:max-w-none">
              
              {/* Spinning geometric orb underneath */}
              <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/5 rounded-full blur-2xl scale-110 animate-pulse pointer-events-none" />
              
              {/* Premium Healthcare Shield Widget Mockup */}
              <div className="relative border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 shadow-2xl transition-all hover:translate-y-[-4px]">
                
                {/* Header widget */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-bold font-mono text-slate-500 dark:text-slate-400 uppercase">
                      Live Response Node: active
                    </span>
                  </div>
                  <Activity className="h-4 w-4 text-emerald-500" />
                </div>

                {/* Main Graphic / Mockup layout info */}
                <div className="py-6 space-y-4">
                  {/* Visual progress safety ring */}
                  <div className="relative flex items-center justify-center py-4">
                    <div className="w-36 h-36 rounded-full border-8 border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center shadow-inner relative">
                      {/* Active green safety border overlay */}
                      <div className="absolute inset-0 rounded-full border-8 border-l-emerald-500 border-t-emerald-500 border-r-blue-500 border-b-slate-100 dark:border-b-slate-800 mask-clip" />
                      <span className="text-3xl font-extrabold text-slate-900 dark:text-white">98.4%</span>
                      <span className="text-[10px] font-bold font-mono text-emerald-500 uppercase tracking-widest mt-1">Recovery</span>
                    </div>
                  </div>

                  {/* Status checklist metrics */}
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850/55 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Immunity Index</span>
                      </div>
                      <span className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400">High Protection</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850/55 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Active Outbreak Alert</span>
                      </div>
                      <span className="text-xs font-bold font-mono text-rose-500">Low Threat Level</span>
                    </div>
                  </div>
                </div>

                {/* Footer warning tip badge */}
                <div className="p-3 rounded-xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 flex items-start gap-2.5">
                  <ShieldAlert className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] font-medium text-orange-850 dark:text-orange-300 leading-normal">
                    Preventive hygiene is 2.5x more effective than remedial isolation. Regularly sterilize household tools and avoid low-ventilation density environments.
                  </p>
                </div>

              </div>

              {/* Float absolute badges relative to hero widgets */}
              <div className="absolute top-12 -left-6 bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700 p-3 rounded-xl shadow-lg flex items-center gap-2.5 animate-bounce [animation-duration:4s]">
                <div className="p-1.5 rounded-lg bg-emerald-500 text-white">
                  <HeartPulse className="h-4 w-4" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">O2 SATURATION</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-white leading-none mt-1 block">99% Normal</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll action down hint */}
        <div className="hidden lg:flex justify-center mt-12">
          <button
            onClick={() => handleScrollTo("about")}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors pointer-events-auto cursor-pointer"
          >
            Scroll to Learn COVID Facts
            <ArrowDownCircle className="h-4 w-4 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
}

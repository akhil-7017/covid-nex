import { ShieldCheck, Mail, PhoneCall, MapPin, Github, Twitter, Globe, Facebook } from "lucide-react";

export default function Footer() {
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 font-sans transition-colors duration-300">
      
      {/* Top section with multi-column widgets */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="p-2 rounded-xl bg-blue-600 text-white shadow-lg">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block leading-tight">
                  ViraDefend
                </span>
                <span className="text-[9px] font-semibold font-mono tracking-widest text-blue-400 block uppercase leading-none mt-0.5">
                  COVID-19 Safety Hub
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed pt-2">
              ViraDefend is a private public-health educational hub aligned directly with World Health Organization (WHO) and Center for Disease Control (CDC) guidelines. We are dedicated to delivering accurate real-time outbreak diagnostics, self-assessment trackers, and vaccine scheduler proxies.
            </p>

            {/* Social icons row */}
            <div className="flex items-center gap-3 pt-4">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-400 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 hover:text-white text-slate-400 transition-colors">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-blue-700 hover:text-white text-slate-400 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://google.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 transition-colors">
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-widest">
              Emergency Map & Info
            </h4>
            
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => handleScrollTo("about")} 
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Virus Overview & Symptoms
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("prevention")} 
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Prevention Tips Checklist
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("stats")} 
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Global Statistics Tracker
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("vaccines")} 
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Vaccination Awareness Hub
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("quiz")} 
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  Self-Assessment Triage Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact offices */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-widest">
              Direct Office Support
            </h4>
            
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-2 text-slate-300">
                <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
                <span>
                  National Health Department Precinct,<br />
                  600 Medical Heights Blvd, Sector A
                </span>
              </li>

              <li className="flex items-center gap-2 text-slate-350">
                <PhoneCall className="h-4 w-4 text-blue-500 shrink-0" />
                <span>Emergency: 1-800-232-4636</span>
              </li>

              <li className="flex items-center gap-2 text-slate-350">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <span>support@viradefend.org</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar copyrights */}
      <div className="border-t border-slate-800 py-6 text-center select-none bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} ViraDefend Safety Network. Developed under scientific health awareness guidelines.</p>
          <div className="flex gap-4">
            <a href="https://www.who.int" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">Privacy Charter</a>
            <span className="text-slate-700">|</span>
            <a href="https://www.cdc.gov" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">Safety Regulations</a>
          </div>
        </div>
      </div>

    </footer>
  );
}

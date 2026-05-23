import React, { useState } from "react";
import { Mail, Send, Sparkles, CheckCircle2, ShieldCheck, HeartPulse, HelpCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Inquiry on Vaccine Boosters",
    query: "",
    consent: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.query || !formData.consent) return;

    // Simulate backend feedback logging
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      subject: "Inquiry on Vaccine Boosters",
      query: "",
      consent: false
    });
    setSubmitted(false);
  };

  return (
    <section id="contact-form" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Splitting Left Info and Right Form */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Explanatory resources */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-blue-100 dark:border-blue-800/30">
              <Mail className="h-3.5 w-3.5" />
              Information Desk
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight leading-tight">
              Report Symptoms or Query Health Guidelines
            </h2>
            
            <p className="text-slate-600 dark:text-slate-355 leading-relaxed text-base">
              Do you have specialized inquiries regarding bivalent boosters, workplace ventilation rules, or suspect local variant surges? Drop a line directly to our public health awareness desk.
            </p>

            <div className="p-4 rounded-xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/40 dark:bg-blue-955/20 text-xs text-slate-600 dark:text-slate-400 space-y-3 leading-relaxed">
              <p className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5 text-sm">
                <ShieldCheck className="h-5 w-5 text-blue-500" />
                Data Security Protocols
              </p>
              <p>
                Our reporting structures strictly follow legal privacy rules. Your logs are persisted purely inside client localized memory states and are not traded or logged externally across third-party marketing brokers.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form panel */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-2xl shadow-sm relative overflow-hidden transition-all duration-300">
              
              {submitted ? (
                /* Success Notification screen */
                <div className="text-center py-8 space-y-5 animate-fade-in select-none">
                  <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/15">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sans">
                      Enquiry Successfully Logged
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. Your question under topic <em>"{formData.subject}"</em> has been processed. Our public registry desk typically answers verified inquiries within 12-24 hours.
                    </p>
                  </div>

                  <div className="p-4 max-w-sm mx-auto rounded-xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-955/10 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2.5 leading-relaxed text-left">
                    <HeartPulse className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <p>
                      An automated educational advice copy has also been sent to <strong>{formData.email}</strong>. Remember to maintain mask compliance in closed public sectors today!
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 rounded-xl text-xs font-bold font-sans uppercase tracking-wider cursor-pointer active:scale-95 transition-all shadow-xs"
                  >
                    Log Secondary Query
                  </button>
                </div>
              ) : (
                /* Active Enquiry Form */
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-0.5">
                      <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full text-xs p-3 bg-white dark:bg-slate-900 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-0.5">
                      <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. jane@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs p-3 bg-white dark:bg-slate-900 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Investigation Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full text-xs p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Inquiry on Vaccine Boosters">Inquiry on Vaccine Boosters & Pfizer/Moderna Slots</option>
                      <option value="Self Symptom Report logging">Report Personal Symptoms/Self-Assessment Query</option>
                      <option value="Workplace Safety Rules info">Workplace Safety Regulations and Mask Compliance</option>
                      <option value="Report surreptitious Variant surge">Report Local Cluster / Suspected Outbreak Surge</option>
                      <option value="General Public Awareness feedback">General Feedback on ViraDefend Safety Hub</option>
                    </select>
                  </div>

                  <div className="space-y-0.5">
                    <label className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block">Enquiry description</label>
                    <textarea
                      required
                      rows={4}
                      maxLength={500}
                      placeholder="Detail your symptoms, travel records, or booster-related concerns down here..."
                      value={formData.query}
                      onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                      className="w-full text-xs p-3 bg-white dark:bg-slate-900 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none resize-none"
                    />
                    <div className="text-right text-[10px] font-mono text-slate-400">
                      {formData.query.length}/500 chars limit
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1.5 select-none text-slate-650 dark:text-slate-300 text-xs">
                    <input
                      type="checkbox"
                      id="data-consent"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 h-4.5 w-4.5 accent-blue-600 rounded cursor-pointer shrink-0"
                    />
                    <label htmlFor="data-consent" className="cursor-pointer leading-normal">
                      I authorize ViraDefend to securely hold this questionnaire log to assist the local health registry, in complete privacy and compliance with CDC reporting norms.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-3"
                  >
                    <Send className="h-4 w-4" />
                    Submit Health Enquiry Form
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

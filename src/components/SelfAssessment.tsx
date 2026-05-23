import { useState } from "react";
import { 
  Sparkles, ShieldCheck, HeartPulse, ShieldAlert, ArrowRight, ArrowLeft, 
  RotateCcw, PhoneCall, AlertTriangle, FileCheck, CheckCircle2 
} from "lucide-react";
import { QUIZ_QUESTIONS } from "../data";

export default function SelfAssessment() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [criticalSymptom, setCriticalSymptom] = useState(false);
  const [finished, setFinished] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const progressPercent = Math.round(((currentIdx) / totalQuestions) * 100);

  const handleSelectOption = (score: number, isCritical?: boolean) => {
    const updatedScores = [...scores];
    updatedScores[currentIdx] = score;
    setScores(updatedScores);

    if (isCritical) {
      setCriticalSymptom(true);
    }

    // Progress automatically to next question
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setFinished(true);
    }
  };

  const handleGoBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setScores([]);
    setCriticalSymptom(false);
    setFinished(false);
  };

  // Tally and analyze results
  const calculateTotalScore = () => {
    return scores.reduce((sum, score) => sum + score, 0);
  };

  const getRiskOutcome = () => {
    const total = calculateTotalScore();
    
    if (criticalSymptom) {
      return {
        level: "CRITICAL ALERT / HIGH RISK",
        color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-955/20 border-rose-250 dark:border-rose-900/30",
        indicator: "bg-rose-500",
        desc: "You have reported critical or emergency warning symptoms (such as extreme respiratory difficulty). Immediate clinical screening is recommended.",
        actions: [
          "Seek professional medical attention. Immediately contact emergency dispatch (911) or have family members transport you to the nearest critical health ward.",
          "Self-isolate strictly from housemates and family. Use a separate closed bedroom and sanitary facility if available.",
          "Avoid physical trips to standard generic medical clinics without calling ahead so they can prep protective isolation zones."
        ]
      };
    }
    
    if (total >= 14) {
      return {
        level: "MODERATE TO HIGH RISK",
        color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-955/20 border-amber-250 dark:border-amber-900/30",
        indicator: "bg-amber-500",
        desc: "You are exhibiting multiple characteristic symptoms of COVID-19 or report direct contact with a confirmed patient. Precautionary testing is recommended.",
        actions: [
          "Secure a COVID-19 PCR salivary or swab test at your earliest opportunity.",
          "Conserve energy and quarantine at home. Avoid commuting, transit, and social gatherings.",
          "Monitor body temperature twice daily and use high-grade sanitizing protocols. Track your oxygen levels with an ear thermometer and pulse oximeter."
        ]
      };
    }

    return {
      level: "LOW RISK / SAFE OUTCOME",
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-955/20 border-emerald-250 dark:border-emerald-900/30",
      indicator: "bg-emerald-500",
      desc: "Your symptom score is very low, suggesting standard wellness. However, continue adhering to hygiene protocols.",
      actions: [
        "Continue standard respiratory hygiene. Sneeze and cough directly into tissues or elbows.",
        "Ensure your vaccine and booster series are fully current to sustain optimum antibodies.",
        "Sanitize high-contact surfaces like keys, cellphones, doorknobs, and desk spaces."
      ]
    };
  };

  const outcome = finished ? getRiskOutcome() : null;

  return (
    <section id="quiz" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold uppercase tracking-wider border border-blue-100 dark:border-blue-800/30">
            <FileCheck className="h-3.5 w-3.5" />
            Triage Assessment
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white font-sans tracking-tight">
            Interactive COVID Self-Assessment Quiz
          </h2>
          <p className="text-slate-600 dark:text-slate-355 text-base">
            Spend 2 minutes confirming symptoms, age factors, and potential exposure routes to compute your health security risk analysis.
          </p>
        </div>

        {/* Quiz Canvas Wrapper */}
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-205/90 dark:border-slate-800 rounded-2xl shadow-md overflow-hidden transition-all">
          
          {/* Main State: Finished Report Screen */}
          {finished && outcome ? (
            <div className="p-6 sm:p-8 space-y-6 animate-fade-in">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/65">
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-sans tracking-tight">
                    Assessment Summary Complete
                  </h3>
                  <p className="text-[11px] text-slate-450 dark:text-slate-400">
                    Symptom score evaluated on scientific CDC metrics.
                  </p>
                </div>
              </div>

              {/* Status Banner */}
              <div className={`p-5 rounded-2xl border ${outcome.color} space-y-2`}>
                <div className="flex items-center gap-2.5 font-extrabold font-mono text-xs uppercase tracking-widest text-slate-450 dark:text-slate-400 leading-none">
                  <span className={`w-3 h-3 rounded-full ${outcome.indicator} inline-block animate-pulse shrink-0`} />
                  Risk Rating Level: {outcome.level}
                </div>
                <p className="text-sm font-sans font-medium leading-relaxed pt-1 text-slate-800 dark:text-slate-200">
                  {outcome.desc}
                </p>
              </div>

              {/* Action Plan items */}
              <div className="space-y-3.5">
                <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">
                  Personalized Advisory Steps:
                </h4>
                
                <ul className="space-y-2.5">
                  {outcome.actions.map((act, index) => (
                    <li 
                      key={index}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 flex items-start gap-3 text-xs font-sans text-slate-705 dark:text-slate-300 leading-relaxed font-semibold shadow-2xs"
                    >
                      <span className="p-1 rounded bg-blue-50 dark:bg-blue-955 text-blue-600 dark:text-blue-300 font-bold font-mono text-[10px] select-none shrink-0 leading-none h-5 w-5 flex items-center justify-center">
                        {index + 1}
                      </span>
                      {act}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons row */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={resetQuiz}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-750 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Evaluate Again / Clear Log
                </button>
                <button
                  onClick={() => {
                    const scrollTarget = document.getElementById("emergency");
                    if (scrollTarget) {
                      scrollTarget.scrollIntoView({ behavior: "smooth", block: "center" });
                    }
                  }}
                  className="w-full py-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-slate-350 dark:hover:border-slate-650 font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-dx flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="h-4 w-4 text-red-500" />
                  Call Emergency Desk
                </button>
              </div>

              {/* Clinical safe advisory footer */}
              <div className="p-3.5 bg-orange-50/50 dark:bg-orange-955/20 rounded-xl border border-orange-100 dark:border-orange-900/35 text-[11px] font-sans text-slate-500 dark:text-slate-400 leading-normal flex gap-2">
                <AlertTriangle className="h-4.5 w-4.5 text-orange-500 shrink-0 mt-0.5" />
                <p>
                  <strong>Urgent Disclaimer:</strong> This advisor provides general guidance for health awareness education. It is not an active molecular diagnosis or real diagnostic consultation. For precise therapeutic care, seek local doctors or molecular laboratories.
                </p>
              </div>

            </div>
          ) : (
            /* Active Progress Questionnaire state */
            <div className="p-6 sm:p-8 space-y-6">
              
              {/* Progress Panel Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-bold font-mono text-slate-400 uppercase tracking-widest">
                  <span>Symptom Triage Questionnaire</span>
                  <span>Question {currentIdx + 1} of {totalQuestions}</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Question text block */}
              <div className="space-y-5 py-2 animate-fade-in">
                <h3 className="text-base sm:text-lg font-extrabold font-sans text-slate-900 dark:text-white leading-normal">
                  {QUIZ_QUESTIONS[currentIdx].text}
                </h3>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] font-mono tracking-wide uppercase text-slate-500 dark:text-slate-400 rounded-md select-none leading-none">
                  <HeartPulse className="h-3 w-3 text-blue-500" />
                  Target: {QUIZ_QUESTIONS[currentIdx].category} evaluation
                </span>
              </div>

              {/* Options Stack */}
              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentIdx].options.map((opt) => (
                  <button
                    key={opt.text}
                    id={`quiz-opt-${opt.text.replace(/\s+/g, '-').toLowerCase()}`}
                    onClick={() => handleSelectOption(opt.score, opt.isCritical)}
                    className="w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 hover:border-blue-500 hover:bg-slate-50/50 dark:hover:bg-slate-850 hover:shadow-xs transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-sans font-medium text-slate-705 dark:text-slate-250 leading-normal group-hover:text-slate-950 dark:group-hover:text-white">
                      {opt.text}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-350 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>

              {/* Progress back check navigation */}
              {currentIdx > 0 && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-start">
                  <button
                    onClick={handleGoBack}
                    className="text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-blue-500 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Previous Query
                  </button>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

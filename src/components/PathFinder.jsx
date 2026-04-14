import React, { useState, useEffect } from 'react';
import { ChevronRight, Sparkles, Brain, Target, Zap, ArrowRight, CheckCircle2, Loader } from 'lucide-react';
import Questionnaire from "./Questionnaire";
import Results from "./Results";

const PathFinder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleStartJourney = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const HowItWorks = () => {
    const steps = [
      {
        number: '01',
        title: 'Answer Questions',
        description: 'Share your interests, skills, and goals through our smart questionnaire',
        icon: Brain,
        color: 'from-blue-400 to-cyan-400',
      },
      {
        number: '02',
        title: 'AI Analysis',
        description: 'Our AI engine analyzes your responses to find the perfect match',
        icon: Zap,
        color: 'from-purple-400 to-pink-400',
      },
      {
        number: '03',
        title: 'Get Recommendations',
        description: 'Receive personalized academic pathways tailored just for you',
        icon: Target,
        color: 'from-emerald-400 to-teal-400',
      },
      {
        number: '04',
        title: 'Start Your Journey',
        description: 'Begin exploring and confidently move toward your ideal future',
        icon: Sparkles,
        color: 'from-orange-400 to-red-400',
      },
    ];

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both`,
                }}
              >
                <div className="relative p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 h-full">
                  {/* Gradient accent line */}
                  <div className={`absolute top-0 left-0 h-1 w-12 rounded-full bg-gradient-to-r ${step.color}`} />

                  {/* Step number */}
                  <div className={`text-6xl font-black bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-4 opacity-40 group-hover:opacity-60 transition-opacity`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const WelcomeStep = () => (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        </div>

        <div className="relative z-10 text-center">
          {/* Logo/Brand */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-white/30">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-semibold text-slate-700">PathFinder AI</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Discover Your
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
              Ideal Academic Path
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg mx-auto leading-relaxed">
            Confused about your future? Let AI guide you toward the perfect academic path in just <span className="font-bold text-slate-900">2-3 minutes</span>.
          </p>

          {/* CTA Button */}
          <button
            onClick={handleStartJourney}
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-blue-600 to-green-600 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 active:scale-95"
          >
            <span>Start My Journey</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Trust indicators */}
          <div className="mt-12 flex justify-center items-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-2xl font-black text-blue-600 mb-1">2-3 min</div>
              <div className="text-xs text-slate-600 font-medium">Quick to Complete</div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-slate-300" />
            <div className="text-center">
              <div className="text-2xl font-black text-purple-600 mb-1">100% Free</div>
              <div className="text-xs text-slate-600 font-medium">No Credit Card</div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-slate-300" />
            <div className="text-center">
              <div className="text-2xl font-black text-green-600 mb-1">AI-Powered</div>
              <div className="text-xs text-slate-600 font-medium">Smart Results</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ExplanationStep = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-20 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Progress indicator */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 border border-blue-200/50">
            <span className="text-sm font-semibold text-blue-700">Step 1 of 2</span>
          </div>
        </div>

      <div className="text-center mb-16">
        <button
          onClick={() => setCurrentStep(2)}
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-blue-600 to-green-600 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-105 active:scale-95"
        >
          <span>Proceed to Questionnaire</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        </div>

        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
            Here's How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A simple, transparent process designed to help you find your path
          </p>
        </div>

        {/* How it works grid */}
        <HowItWorks />

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6 text-sm">
            Ready to discover your ideal path?
          </p>
        </div>
      </div>
    </div>
  );

  const LoadingStep = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-purple-50 to-green-50 flex items-center justify-center px-4">
      <div className="text-center">
        {/* Animated gradient orb */}
        <div className="mb-8 relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 animate-pulse" />
          <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
            <Loader className="w-12 h-12 text-blue-600 animate-spin" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Opening Your Form
        </h2>
        <p className="text-slate-600 mb-6 max-w-sm">
          We're preparing your personalized questionnaire...
        </p>

        {/* Progress bar */}
        <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-blue-600 to-green-600 animate-progress" />
        </div>

        <p className="text-xs text-slate-500 mt-6">
          You'll be redirected in a moment
        </p>
      </div>
    </div>
  );

  const FormRedirectStep = () => (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 py-20 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress indicator */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100/50 border border-green-200/50">
            <span className="text-sm font-semibold text-green-700">Step 2 of 2</span>
          </div>
        </div>

        {/* Main content */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 mb-6">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-4xl font-black text-slate-900 mb-4">
            Almost There!
          </h2>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            You're about to take the questionnaire that will unlock your personalized academic pathway. It takes just <span className="font-bold">2-3 minutes</span> to complete.
          </p>
        </div>

        {/* What to expect card */}
        <div className="bg-white/80 backdrop-blur-sm border border-white/30 rounded-2xl p-8 mb-8">
          <h3 className="text-lg font-bold text-slate-900 mb-4">What to Expect</h3>
          <ul className="space-y-3">
            {[
              'Simple questions about your interests and goals',
              'No right or wrong answers',
              'Your responses are 100% private',
              'Instant AI-powered recommendations',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Main CTA */}
        <button
          onClick={handleRedirectToForm}
          className="w-full group relative px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-blue-600 to-green-600 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-[1.02] active:scale-95 mb-4"
        >
          <span>Start the Questionnaire</span>
        </button>

        <button
          onClick={() => setCurrentStep(1)}
          className="w-full px-8 py-3 rounded-full font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          Back to Explanation
        </button>
      </div>
    </div>
  );

  // Render based on current step
  if (isLoading) {
    return <LoadingStep />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-lg text-slate-900">PathFinder</span>
          </div>
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(0)}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              ← Back Home
            </button>
          )}
        </div>
      </nav>

      {/* Main content */}
      <main>
        {currentStep === 0 && <WelcomeStep />}
        {currentStep === 1 && <ExplanationStep />}
        {currentStep === 2 && (
          <Questionnaire
            onSubmit={(data) => {
              setUserData(data);
              setCurrentStep(3);
            }}
          />
        )}

        {currentStep === 3 && <Results data={userData} />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 text-center text-sm text-slate-400">
        <p>© 2026 PathFinder AI. Helping students discover their ideal futures.</p>
      </footer>

      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@500&family=Inter:wght@400;500;600;700;900&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-progress {
          animation: progress 1.5s ease-in-out forwards;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default PathFinder;

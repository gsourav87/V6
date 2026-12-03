import { lazy, Suspense } from "react";

const TodayBengaliDate = lazy(() => import("./pages/TodayBengaliDate"));
const DatePage         = lazy(() => import("./pages/DatePage"));
const MonthPage        = lazy(() => import("./pages/MonthPage"));
const RashifalPage     = lazy(() => import("./pages/RashifalPage"));
const PanjikaPage      = lazy(() => import("./pages/PanjikaPage"));
const MuhurtaPage      = lazy(() => import("./pages/MuhurtaPage"));
const WeatherPage      = lazy(() => import("./pages/WeatherPage"));
const FestivalPage     = lazy(() => import("./pages/FestivalPage"));
const PersonalityPage  = lazy(() => import("./pages/PersonalityPage"));
const FestivalsPage    = lazy(() => import("./pages/FestivalsPage"));
const FinancePage      = lazy(() => import("./pages/FinancePage"));
const ArticlesPage     = lazy(() => import("./pages/ArticlesPage"));
const ArticlePage      = lazy(() => import("./pages/ArticlePage"));
const AboutPage        = lazy(() => import("./pages/AboutPage"));
const ContactPage      = lazy(() => import("./pages/ContactPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const DisclaimerPage   = lazy(() => import("./pages/DisclaimerPage"));
const DurgaPuja2026USA = lazy(() => import("./pages/en/DurgaPuja2026USA"));
const AgeCalculatorPage   = lazy(() => import("./pages/AgeCalculatorPage"));
const DateDifferencePage  = lazy(() => import("./pages/DateDifferencePage"));
const BirthRashiPage      = lazy(() => import("./pages/BirthRashiPage"));
const NamazTimePage       = lazy(() => import("./pages/NamazTimePage"));
const ImportantDaysPage   = lazy(() => import("./pages/ImportantDaysPage"));
const NotFound         = lazy(() => import("./pages/not-found"));

import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Route, Switch, Router as WouterRouter, Link, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/components/AuthContext";

import { useCalendar } from "@/hooks/useCalendar";

import { Header } from "@/components/Header";
import { NavBar } from "@/components/NavBar";
import { LiveClock } from "@/components/LiveClock";
import { MonthNavigator } from "@/components/MonthNavigator";
import { CalendarGrid } from "@/components/CalendarGrid";

// Modal-only content — never needed for first paint, so keep it out of the
// initial bundle too (only fetched once a user opens the modal).
const LoginPage       = lazy(() => import("@/components/LoginPage").then(m => ({ default: m.LoginPage })));
const DayDetailsModal = lazy(() => import("@/components/DayDetailsModal").then(m => ({ default: m.DayDetailsModal })));
import { FestivalSpotlight } from "@/components/FestivalSpotlight";
import { DurgaPujaBanner } from "@/components/DurgaPujaBanner";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { AstronomicalFooter } from "@/components/AstronomicalFooter";
import { InstallPrompt } from "@/components/InstallPrompt";
import { NotifyPrompt } from "@/components/NotifyPrompt";

const queryClient = new QueryClient();

function Home() {
  const {
    selectedYear,
    selectedMonth,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    setMonth,
    setYear,
  } = useCalendar();

  // Just today's date for calendar highlighting — deliberately NOT the ticking
  // useTodayInfo() hook, which re-renders every second. LiveClock already runs
  // its own independent per-second timer for the clock face; duplicating that
  // here would re-render the whole homepage every tick for no reason.
  const [now] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [, navigate] = useLocation();

  useEffect(() => {
    // Fired via GTM (Custom Event trigger "homepage_landing") rather than a
    // direct gtag() call — GTM's gtm.js doesn't expose window.gtag the way
    // the old gtag.js loader did, only dataLayer. This also keeps the actual
    // Ads conversion ID out of the app code entirely; GTM owns that mapping.
    (window as any).dataLayer?.push({ event: "homepage_landing" });
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <NavBar />

      <main className="max-w-6xl mx-auto px-3 sm:px-5 md:px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-4 mt-2">
          <div className="flex-1" />
          <Header onLoginClick={() => setShowLoginModal(true)} />
        </div>

        <DurgaPujaBanner />

        <LiveClock />

        {/* Page navigation cards */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3 mt-4">
          {([
            { href: "/panjika",  icon: "📅", label: "পঞ্জিকা",  desc: "তিথি · নক্ষত্র · রাহু কাল", tile: "from-orange-500 to-rose-600" },
            { href: "/rashifal", icon: "⭐", label: "রাশিফল",  desc: "আজকের রাশিফল",            tile: "from-violet-500 to-indigo-600" },
            { href: "/articles", icon: "📚", label: "ঐতিহ্য",  desc: "ইতিহাস ও নিবন্ধ",         tile: "from-emerald-500 to-teal-600" },
            { href: "/weather",  icon: "🌤️", label: "আবহাওয়া", desc: "৭ দিনের পূর্বাভাস",       tile: "from-cyan-500 to-teal-600" },
            { href: "/finance",  icon: "💰", label: "বাজার",   desc: "মুদ্রা · জ্বালানি · শেয়ার", tile: "from-amber-500 to-yellow-600" },
          ] as const).map(({ href, icon, label, desc, tile }, i) => (
            <Link
              key={href}
              href={href}
              className={`group card-lift animate-fade-up stagger-${i + 1} flex flex-col items-center gap-2 bg-card border border-border/70 rounded-2xl p-3 hover:border-primary/40 hover:shadow-premium text-center`}
            >
              <span className={`grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br ${tile} text-2xl shadow-md ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                {icon}
              </span>
              <span className="text-xs font-bengali font-bold text-foreground leading-tight">{label}</span>
              <span className="text-[10px] font-bengali text-muted-foreground leading-tight hidden sm:block">{desc}</span>
            </Link>
          ))}
        </div>

        {/* Festival spotlight — the one time-sensitive highlight worth a full card */}
        <div className="mt-5 animate-fade-up stagger-2">
          <FestivalSpotlight />
        </div>

        {/* Calendar — the main event, given real room to breathe */}
        <div className="mt-8">
          <MonthNavigator
            selectedYear={selectedYear}
            selectedMonth={selectedMonth}
            setYear={setYear}
            setMonth={setMonth}
            goToPrevMonth={goToPrevMonth}
            goToNextMonth={goToNextMonth}
            goToToday={goToToday}
          />

          <CalendarGrid
            year={selectedYear}
            month={selectedMonth}
            todayDate={now}
            onDateClick={(date) => {
              setSelectedDate(date);
              navigate(
                `/date/${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
              );
            }}
            className="-mx-3 sm:mx-0 rounded-none sm:rounded-3xl border-x-0 sm:border-x"
          />

          <Link
            href="/important-days"
            className="group mt-6 flex items-center gap-3 bg-card border border-border/70 rounded-2xl px-5 py-4 hover:border-primary/40 hover:shadow-premium transition-all"
          >
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 text-xl shadow-md ring-1 ring-white/20 shrink-0">
              ✨
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-bengali font-bold text-foreground text-sm">এই মাসের বিশেষ দিন ও উৎসব</div>
              <div className="font-bengali text-xs text-muted-foreground">সম্পূর্ণ তালিকা দেখুন</div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors shrink-0" />
          </Link>
        </div>

        {/* WhatsApp channel CTA */}
        <div className="mt-10 animate-fade-up">
          <WhatsAppCTA />
        </div>
      </main>

      {/* Day details modal */}
      {selectedDate && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedDate(null)}
          />
          <div className="relative z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl">
            <Suspense fallback={null}>
              <DayDetailsModal
                date={selectedDate}
                onClose={() => setSelectedDate(null)}
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* Login modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLoginModal(false)}
          />
          <div className="relative z-50 w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold font-bengali">সাইন ইন / সাইন আপ</h2>
              <button
                onClick={() => setShowLoginModal(false)}
                className="text-muted-foreground hover:text-foreground text-xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <Suspense fallback={null}>
              <LoginPage onSuccess={() => setShowLoginModal(false)} />
            </Suspense>
          </div>
        </div>
      )}

      <AstronomicalFooter />
    </div>
  );
}

// Reset scroll to the top whenever the route changes, so a new page (e.g. a
// date opened from low in the month grid) never appears scrolled to its footer.
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="bangla-calendar-theme">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <ScrollToTop />
              <Suspense fallback={<div className="min-h-screen" />}>
              <Switch>
                <Route path="/">
                  <Home />
                </Route>

                <Route path="/today-bengali-date">
                  <TodayBengaliDate />
                </Route>

                <Route path="/date/:year/:month/:day">
                  <DatePage />
                </Route>

                <Route path="/month/:month/:year">
                  <MonthPage />
                </Route>

                <Route path="/panjika">
                  <PanjikaPage />
                </Route>

                <Route path="/muhurta">
                  <MuhurtaPage />
                </Route>

                <Route path="/rashifal">
                  <RashifalPage />
                </Route>

                <Route path="/weather">
                  <WeatherPage />
                </Route>

                <Route path="/festival/:slug">
                  <FestivalPage />
                </Route>

                <Route path="/personality/:slug">
                  <PersonalityPage />
                </Route>

                <Route path="/festivals">
                  <FestivalsPage />
                </Route>

                <Route path="/finance">
                  <FinancePage />
                </Route>

                <Route path="/articles">
                  <ArticlesPage />
                </Route>

                <Route path="/articles/:slug">
                  <ArticlePage />
                </Route>

                <Route path="/about">
                  <AboutPage />
                </Route>

                <Route path="/contact">
                  <ContactPage />
                </Route>

                <Route path="/privacy-policy">
                  <PrivacyPolicyPage />
                </Route>

                <Route path="/disclaimer">
                  <DisclaimerPage />
                </Route>

                <Route path="/en/durga-puja-2026-usa-uk-canada-dates-times">
                  <DurgaPuja2026USA />
                </Route>

                <Route path="/age-calculator">
                  <AgeCalculatorPage />
                </Route>

                <Route path="/date-difference">
                  <DateDifferencePage />
                </Route>

                <Route path="/birth-rashi-calculator">
                  <BirthRashiPage />
                </Route>

                <Route path="/namaz-time">
                  <NamazTimePage />
                </Route>

                <Route path="/important-days">
                  <ImportantDaysPage />
                </Route>

                <Route>
                  <NotFound />
                </Route>
              </Switch>
              </Suspense>
            </WouterRouter>
            <InstallPrompt />
            <NotifyPrompt />
            <Toaster />
            <SpeedInsights />
            <Analytics />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;

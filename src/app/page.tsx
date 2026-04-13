"use client";

import Image from "next/image";
import {
  ArrowRight,
  Check,
  Star,
  Utensils,
  Camera,
  Mic,
  BarChart3,
  TrendingUp,
  Flame,
  Award,
  Apple,
  Play,
  QrCode,
  Mail,
  MapPin,
  Users,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
  TextGenerateEffect,
  FloatingElement,
  TiltCard,
  SpotlightCard,
  GridBackground,
  AnimatedCounter,
  InfiniteMovingCards,
  MagneticButton,
} from "@/components/ui/animated";

/* Simple inline SVG social icons (lucide-react doesn't ship brand icons) */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

/* ───────────────────────── Navbar ───────────────────────── */
function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Oatmeal"
            width={36}
            height={36}
            className="size-9"
          />
          <span className="text-xl font-bold text-cherry-300">Oatmeal</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-mauve-300 md:flex">
          <a
            href="#"
            className="text-cherry-300 transition hover:text-cherry-200"
          >
            Home
          </a>
          <a href="#features" className="transition hover:text-cherry-300">
            Features
          </a>
          <a href="#screenshots" className="transition hover:text-cherry-300">
            Screenshots
          </a>
          <a href="#pricing" className="transition hover:text-cherry-300">
            Pricing
          </a>
          <a href="#faq" className="transition hover:text-cherry-300">
            FAQ
          </a>
          <a href="#contact" className="transition hover:text-cherry-300">
            Contact
          </a>
        </nav>

        <MagneticButton>
          <Button className="hidden rounded-full bg-cherry-300 px-5 text-white hover:bg-cherry-200 md:inline-flex">
            Download App <ArrowRight className="ml-1 size-4" />
          </Button>
        </MagneticButton>

        <button
          className="flex size-9 items-center justify-center rounded-md border border-border md:hidden"
          aria-label="Menu"
        >
          <svg
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

/* ─────────────────────── Hero Section ─────────────────────── */
function HeroSection() {
  return (
    <GridBackground>
      <section className="relative overflow-hidden bg-gradient-to-b from-pink-900 via-white to-white pb-8 pt-16 lg:pt-24">
        {/* Animated gradient blobs */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cherry-500/30 blur-[120px] animate-pulse" />
        <div className="pointer-events-none absolute -top-12 left-1/4 h-80 w-80 rounded-full bg-powder-500/40 blur-[100px] animate-pulse [animation-delay:1s]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn delay={0.1}>
            <Badge className="mb-4 inline-flex items-center gap-1.5 rounded-full border-cherry-600 bg-cherry-800 px-4 py-1.5 text-xs font-medium text-cherry-200">
              <Sparkles className="size-3" /> AI-Powered Nutrition
            </Badge>
          </FadeIn>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-mauve-100 sm:text-5xl lg:text-6xl">
            <TextGenerateEffect words="Track Your Meals Anytime, Anywhere." />
          </h1>

          <FadeIn delay={0.5}>
            <p className="mx-auto mt-4 max-w-xl text-base text-mauve-400 sm:text-lg">
              Oatmeal helps you log food with text, voice, or photos, understand
              your macros, and stay consistent with your nutrition goals — all
              in one simple app.
            </p>
          </FadeIn>

          <FadeIn delay={0.7}>
            <div className="mt-8 flex items-center justify-center gap-4">
              <MagneticButton>
                <Button className="h-12 rounded-full bg-cherry-300 px-6 text-white shadow-lg shadow-cherry-300/25 transition-all hover:bg-cherry-200 hover:shadow-xl hover:shadow-cherry-300/30">
                  <Apple className="mr-2 size-5" /> App Store
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button className="h-12 rounded-full bg-mauve-100 px-6 text-white shadow-lg transition-all hover:bg-mauve-200 hover:shadow-xl">
                  <Play className="mr-2 size-5" /> Google Play
                </Button>
              </MagneticButton>
            </div>
          </FadeIn>

          {/* Phone mockups */}
          <div className="relative mx-auto mt-12 flex max-w-4xl items-end justify-center gap-4 lg:gap-6">
            {/* Left card */}
            <FloatingElement duration={5} y={12} delay={0.5}>
              <div className="hidden w-44 rounded-2xl border border-border bg-white/90 p-3 shadow-lg backdrop-blur-sm sm:block lg:w-52">
                <div className="mb-2 flex items-center gap-2">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-full"
                  />
                  <div>
                    <div className="h-2.5 w-20 rounded bg-alabaster-600" />
                    <div className="mt-1 h-2 w-14 rounded bg-alabaster-700" />
                  </div>
                </div>
                <div className="rounded-lg bg-powder-700 p-2 text-left text-xs text-mauve-300">
                  How can I help you track today?
                </div>
              </div>
            </FloatingElement>

            {/* Center phone */}
            <FadeIn delay={0.3} direction="up">
              <div className="relative h-[420px] w-[210px] overflow-hidden rounded-[2rem] border-4 border-mauve-100 bg-white shadow-2xl sm:h-[480px] sm:w-[240px] lg:h-[520px] lg:w-[260px]">
                <Image
                  src="/screenshots/splash.png"
                  alt="Oatmeal app main screen"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </FadeIn>

            {/* Right card */}
            <FloatingElement duration={6} y={15} delay={1}>
              <div className="hidden w-44 rounded-2xl border border-border bg-white/90 p-3 shadow-lg backdrop-blur-sm sm:block lg:w-52">
                <div className="text-xs font-semibold text-mauve-200">
                  My Macros
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span>Calories</span>
                    <span className="font-semibold text-cherry-300">1,420</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-alabaster-700">
                    <div className="h-1.5 w-3/5 rounded-full bg-gradient-to-r from-cherry-400 to-cherry-300 transition-all" />
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Protein</span>
                    <span className="font-semibold text-powder-300">82g</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-alabaster-700">
                    <div className="h-1.5 w-2/5 rounded-full bg-gradient-to-r from-powder-400 to-powder-300 transition-all" />
                  </div>
                </div>
              </div>
            </FloatingElement>
          </div>

          {/* Social proof strip */}
          <FadeIn delay={0.9}>
            <div className="mx-auto mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-mauve-400 lg:gap-10">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-cherry-300" />
                <span>
                  <strong className="text-mauve-100">
                    <AnimatedCounter target={50000} suffix="+" />
                  </strong>{" "}
                  Active Users
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="size-4 fill-powder-300 text-powder-300" />
                <span>
                  <strong className="text-mauve-100">4.9</strong> App Store
                  Rating
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="size-4 text-cherry-300" />
                <span>
                  <strong className="text-mauve-100">HIPAA</strong> Compliant
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </GridBackground>
  );
}

/* ──────────────────── Features Section ──────────────────── */
const features = [
  {
    icon: Utensils,
    title: "Easy Meal Logging",
    description:
      "Find and log meals with text, voice, or photos. Oatmeal automatically estimates your nutrition so you don't have to.",
  },
  {
    icon: BarChart3,
    title: "Macro Tracker",
    description:
      "Log calories, protein, carbs, fat, and fiber with smart estimations that keep you on track.",
  },
  {
    icon: Camera,
    title: "Instant Photo Logging",
    description:
      "Snap a photo of your meal and Oatmeal turns it into a structured macro entry instantly. No manual searching required.",
  },
  {
    icon: TrendingUp,
    title: "Personalized Insights",
    description:
      "View weekly averages, calorie alignment, macro balance, consistency score, and progress patterns.",
  },
  {
    icon: Mic,
    title: "Voice Logging",
    description:
      "Describe your meal out loud and Oatmeal captures it. Perfect for on-the-go logging without typing.",
  },
  {
    icon: Award,
    title: "Secure & Private",
    description:
      "Your nutrition data stays safe with industry-standard encryption and privacy practices.",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              Everything You Need.{" "}
              <span className="block">Nothing You Don&apos;t.</span>
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              Comprehensive nutrition tracking designed with simplicity and
              accuracy in mind.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.1}
        >
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <SpotlightCard className="h-full rounded-xl">
                <Card className="group h-full border border-border/60 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardHeader className="pb-2">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-cherry-800 text-cherry-300 transition-transform duration-300 group-hover:scale-110">
                      <f.icon className="size-5" />
                    </div>
                    <CardTitle className="text-base font-semibold text-mauve-100">
                      {f.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm text-mauve-400">
                      {f.description}
                    </CardDescription>
                    <a
                      href="#"
                      className="mt-3 inline-flex items-center text-sm font-medium text-cherry-300 transition hover:text-cherry-200"
                    >
                      Learn More{" "}
                      <ArrowRight className="ml-1 size-3.5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </CardContent>
                </Card>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4}>
          <div className="mt-10 text-center">
            <MagneticButton>
              <Button className="rounded-full bg-cherry-300 px-6 text-white hover:bg-cherry-200">
                Explore All Features <ArrowRight className="ml-1 size-4" />
              </Button>
            </MagneticButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ──────────────── Stats Section ──────────────── */
function StatsSection() {
  const stats = [
    { value: 50000, suffix: "+", label: "Active Users" },
    { value: 2, suffix: "M+", label: "Meals Logged" },
    { value: 4.9, suffix: "", label: "App Rating" },
    { value: 99, suffix: "%", label: "Accuracy" },
  ];

  return (
    <section className="border-y border-border/40 bg-gradient-to-r from-cherry-900/50 via-pink-900/50 to-powder-900/50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <FadeIn key={stat.label} direction="up">
              <div className="text-center">
                <div className="text-3xl font-bold text-mauve-100 sm:text-4xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-sm text-mauve-400">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── Why Thousands Trust Section ──────────────── */
const trustCards = [
  {
    icon: Utensils,
    title: "Log Meals Your Way",
    description:
      "Never miss a data point — use text, voice, or photos to capture exactly what you ate, whenever you ate it.",
    screenshotSrc: "/screenshots/splash.png",
  },
  {
    icon: BarChart3,
    title: "Track Your Macros",
    description:
      "Never miss a calorie again — get personalized macro splits, daily totals, and progress at a glance.",
    screenshotSrc: "/screenshots/splash.png",
  },
  {
    icon: Flame,
    title: "Log in 3 Taps",
    description:
      "Instantly log your favorite meals in seconds. Save frequent items and re-log them with a single tap.",
    screenshotSrc: "/screenshots/splash.png",
  },
];

function TrustSection() {
  return (
    <section className="bg-alabaster-900 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              Why Thousands Trust Oatmeal
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              See how Oatmeal makes nutrition tracking effortless.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="mt-14 grid gap-8 lg:grid-cols-3"
          staggerDelay={0.15}
        >
          {trustCards.map((card) => (
            <StaggerItem key={card.title}>
              <div className="text-center">
                <div className="mb-3 flex items-center justify-center gap-2">
                  <card.icon className="size-5 text-cherry-300" />
                  <h3 className="text-lg font-semibold text-mauve-100">
                    {card.title}
                  </h3>
                </div>
                <p className="mb-6 text-sm text-mauve-400">
                  {card.description}
                </p>
                <TiltCard className="mx-auto w-fit">
                  <div className="relative mx-auto h-[380px] w-[200px] overflow-hidden rounded-[1.5rem] border-2 border-mauve-100 bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl">
                    <Image
                      src={card.screenshotSrc}
                      alt={card.title}
                      width={200}
                      height={380}
                      className="size-full object-cover"
                    />
                  </div>
                </TiltCard>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ──────────────── How It Works Section ──────────────── */
function HowItWorksSection() {
  const steps = [
    {
      icon: Camera,
      title: "Snap or Speak",
      description: "Take a photo of your meal or describe it with your voice.",
    },
    {
      icon: Zap,
      title: "AI Analyzes",
      description: "Our AI instantly identifies foods and estimates macros.",
    },
    {
      icon: BarChart3,
      title: "Track & Improve",
      description: "View insights, hit your goals, and build healthy streaks.",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              Three simple steps to smarter nutrition tracking.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-3"
          staggerDelay={0.2}
        >
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="relative text-center">
                <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cherry-300 to-pink-400 text-white shadow-lg shadow-cherry-300/25">
                  <step.icon className="size-7" />
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full text-5xl font-bold text-alabaster-700/60">
                  {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-mauve-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-mauve-400">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ──────────────────────── Screenshots ──────────────────────── */
function ScreenshotsSection() {
  return (
    <section
      id="screenshots"
      className="bg-white py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              See Oatmeal in Action
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              Explore the clean, intuitive interface designed for daily use.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12">
          <InfiniteMovingCards
            items={[1, 2, 3, 4, 5]}
            speed="slow"
            renderItem={(item) => (
              <TiltCard key={`screenshot-${item}`}>
                <div className="relative h-[320px] w-[160px] shrink-0 overflow-hidden rounded-[1.25rem] border-2 border-mauve-100 bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <Image
                    src="/screenshots/splash.png"
                    alt={`Oatmeal screenshot ${item}`}
                    width={160}
                    height={320}
                    className="size-full object-cover"
                  />
                </div>
              </TiltCard>
            )}
          />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────── Pricing Section ────────────────────── */
const plans = [
  {
    name: "Basic",
    price: "Free",
    period: "Forever",
    highlighted: false,
    features: [
      "Log up to 5 meals/day",
      "Basic macro tracking",
      "Daily calorie target",
      "Photo meal logging",
      "Streak tracking",
    ],
  },
  {
    name: "Premium",
    price: "$4.99",
    period: "per month",
    highlighted: true,
    features: [
      "Unlimited meal logging",
      "Advanced insights & trends",
      "Voice meal logging",
      "Frequent meal shortcuts",
      "Priority support",
      "Custom macro targets",
    ],
  },
  {
    name: "Family",
    price: "$9.99",
    period: "per month",
    highlighted: false,
    features: [
      "Everything in Premium",
      "Up to 5 family members",
      "Shared nutrition dashboard",
      "Meal planning tools",
      "Emergency nutrition consults",
      "24/7 support",
    ],
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="bg-alabaster-900 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              Flexible Plans for Every User
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              Start free, upgrade anytime. No hidden fees, cancel whenever.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer
          className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3"
          staggerDelay={0.15}
        >
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <SpotlightCard className="h-full rounded-xl">
                <Card
                  className={`relative flex h-full flex-col overflow-hidden border transition-all duration-300 hover:-translate-y-1 ${
                    plan.highlighted
                      ? "border-cherry-300 bg-cherry-300 text-white shadow-xl shadow-cherry-300/20"
                      : "border-border bg-white hover:shadow-lg"
                  }`}
                >
                  {plan.highlighted && (
                    <Badge className="absolute right-4 top-4 rounded-full bg-white/20 text-xs text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle
                      className={`text-lg font-semibold ${
                        plan.highlighted ? "text-white" : "text-mauve-100"
                      }`}
                    >
                      {plan.name}
                    </CardTitle>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span
                        className={`text-4xl font-bold ${
                          plan.highlighted ? "text-white" : "text-mauve-100"
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-white/70" : "text-mauve-400"
                        }`}
                      >
                        {plan.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm"
                        >
                          <Check
                            className={`mt-0.5 size-4 shrink-0 ${
                              plan.highlighted
                                ? "text-white"
                                : "text-cherry-300"
                            }`}
                          />
                          <span
                            className={
                              plan.highlighted
                                ? "text-white/90"
                                : "text-mauve-300"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className={`w-full rounded-full transition-all duration-300 ${
                        plan.highlighted
                          ? "bg-white text-cherry-300 hover:bg-white/90 hover:shadow-lg"
                          : "bg-cherry-300 text-white hover:bg-cherry-200 hover:shadow-lg"
                      }`}
                    >
                      Get Started
                    </Button>
                  </CardFooter>
                </Card>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.3}>
          <div className="mt-8 text-center">
            <a
              href="#"
              className="inline-flex items-center text-sm font-medium text-cherry-300 transition hover:text-cherry-200"
            >
              Compare All Plans <ArrowRight className="ml-1 size-3.5" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ────────────────── Download CTA Section ────────────────── */
function DownloadCTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-cherry-300 via-cherry-400 to-pink-400 py-16 lg:py-20">
      {/* Decorative grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <FloatingElement duration={8} y={6}>
            <Image
              src="/logo.png"
              alt=""
              width={64}
              height={64}
              className="mx-auto mb-6 size-16 drop-shadow-lg"
            />
          </FloatingElement>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Download Oatmeal &amp; Take Control of Your Nutrition
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
            Download on App Store | Get it on Google Play. Scan the QR code to
            get Oatmeal on App Store &amp; Play Store.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mx-auto mt-8 flex size-28 items-center justify-center rounded-xl border-2 border-white/30 bg-white shadow-lg transition-transform duration-300 hover:scale-105">
            <QrCode className="size-16 text-cherry-300" />
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-6 flex items-center justify-center gap-4">
            <MagneticButton>
              <Button className="h-11 rounded-full bg-mauve-100 px-5 text-white hover:bg-mauve-200">
                <Apple className="mr-2 size-5" /> App Store
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button className="h-11 rounded-full bg-mauve-100 px-5 text-white hover:bg-mauve-200">
                <Play className="mr-2 size-5" /> Google Play
              </Button>
            </MagneticButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ──────────────────── Testimonials Section ──────────────────── */
const testimonials = [
  {
    name: "Jannatul Ferdous",
    text: "I never thought tracking meals could be this easy. Oatmeal makes it simple and fast!",
    rating: 5,
  },
  {
    name: "Rafiq Ahmad",
    text: "Perfect for managing my daily macros and nutrition goals. Everything in one place.",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    text: "The voice logging feature saved me so much time. Professional tracking, great results!",
    rating: 5,
  },
  {
    name: "Tanvir",
    text: "I logged a meal during my lunch break — no typing, just a photo. So helpful!",
    rating: 5,
  },
  {
    name: "Shabnam",
    text: "Finally, an app that reminds me about my nutrition on time. Super helpful!",
    rating: 5,
  },
  {
    name: "Mehendi",
    text: "The AI meal analysis feature saved me from unnecessary calorie counting.",
    rating: 5,
  },
] as const;

function TestimonialsSection() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-mauve-100 sm:text-4xl">
              Real People. Real Results.
            </h2>
            <p className="mt-3 text-base text-mauve-400">
              Thousands trust Oatmeal for their daily nutrition needs.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14">
          <InfiniteMovingCards
            items={testimonials}
            speed="normal"
            direction="left"
            renderItem={(item) => {
              const t = item as (typeof testimonials)[number];
              return (
                <Card
                  key={t.name}
                  className="w-[320px] shrink-0 border border-border/60 bg-white"
                >
                  <CardContent className="pt-6">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-cherry-800 text-sm font-bold text-cherry-300">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-mauve-100">
                          {t.name}
                        </p>
                        <div className="flex gap-0.5">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="size-3.5 fill-powder-300 text-powder-300"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-mauve-400">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </CardContent>
                </Card>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── Footer ──────────────────────── */
function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-alabaster-900 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Oatmeal"
                width={32}
                height={32}
                className="size-8"
              />
              <span className="text-xl font-bold text-cherry-300">Oatmeal</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-mauve-400">
              Your personal AI nutrition companion for a healthier, organized
              life.
            </p>
            <div className="mt-5 flex max-w-xs">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="h-10 flex-1 rounded-l-full border border-border bg-white px-4 text-sm text-mauve-100 outline-none placeholder:text-mauve-600 focus:border-cherry-400"
              />
              <button className="h-10 rounded-r-full bg-cherry-300 px-4 text-sm font-medium text-white transition hover:bg-cherry-200">
                Subscribe
              </button>
            </div>
            <div className="mt-5 flex gap-3">
              {[FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex size-9 items-center justify-center rounded-full border border-border text-mauve-400 transition-all duration-300 hover:bg-cherry-300 hover:text-white hover:-translate-y-0.5"
                  >
                    <Icon className="size-4" />
                  </a>
                ),
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-mauve-100">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-mauve-400">
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-mauve-100">Help</h4>
            <ul className="space-y-2 text-sm text-mauve-400">
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-cherry-300">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold text-mauve-100">
              Contact Info
            </h4>
            <ul className="space-y-2 text-sm text-mauve-400">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-cherry-300" /> hello@oatmeal.app
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-cherry-300" /> San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-mauve-400">
          © {new Date().getFullYear()} Oatmeal Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────── Page Composition ────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TrustSection />
        <ScreenshotsSection />
        <PricingSection />
        <DownloadCTASection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}

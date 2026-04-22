"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Apple,
  ArrowRight,
  BarChart3,
  Camera,
  Check,
  Flame,
  Mic,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Utensils,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type StorySection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  background: string;
  screen: "capture" | "macros" | "insights" | "coach";
};

const storySections: StorySection[] = [
  {
    id: "capture",
    eyebrow: "Capture Fast",
    title: "Log meals the way life actually happens.",
    description:
      "Type it, say it, or snap it. Oatmeal keeps meal logging quick enough to stay consistent on busy days.",
    points: [
      "Text, voice, and photo logging in one flow",
      "Designed for fast entries instead of manual searching",
      "Built to reduce friction and protect your streak",
    ],
    background:
      "linear-gradient(135deg, rgba(255, 166, 124, 0.35) 0%, rgba(255, 202, 212, 0.3) 42%, rgba(255, 255, 255, 0.92) 100%)",
    screen: "capture",
  },
  {
    id: "macros",
    eyebrow: "See The Numbers",
    title: "Turn every meal into macro clarity.",
    description:
      "Calories, protein, carbs, fat, and fiber stay readable at a glance, so progress feels understandable instead of overwhelming.",
    points: [
      "Daily targets and remaining macros are always visible",
      "Color-coded summaries make progress easier to scan",
      "Helpful for both casual tracking and performance goals",
    ],
    background:
      "linear-gradient(135deg, rgba(244, 172, 183, 0.34) 0%, rgba(255, 229, 217, 0.28) 45%, rgba(255, 255, 255, 0.94) 100%)",
    screen: "macros",
  },
  {
    id: "insights",
    eyebrow: "Build Momentum",
    title: "Spot patterns, not just isolated entries.",
    description:
      "Oatmeal helps you connect your daily behavior to weekly consistency, calorie alignment, and habit momentum.",
    points: [
      "Weekly views surface trends instead of noise",
      "Progress visuals stay lightweight and easy to read",
      "Designed to encourage sustainable consistency",
    ],
    background:
      "linear-gradient(135deg, rgba(216, 226, 220, 0.5) 0%, rgba(255, 255, 255, 0.95) 52%, rgba(255, 202, 212, 0.18) 100%)",
    screen: "insights",
  },
  {
    id: "coach",
    eyebrow: "Stay Supported",
    title: "Get smart guidance without losing simplicity.",
    description:
      "The experience keeps coaching contextual and calm, helping you make better choices without cluttering the interface.",
    points: [
      "Helpful nudges instead of overwhelming dashboards",
      "Private-by-default design language built around trust",
      "A premium feel grounded in Oatmeal's soft palette",
    ],
    background:
      "linear-gradient(135deg, rgba(244, 172, 183, 0.42) 0%, rgba(255, 202, 212, 0.24) 46%, rgba(255, 255, 255, 0.94) 100%)",
    screen: "coach",
  },
];

const featureCards = [
  {
    icon: Camera,
    title: "Photo-first logging",
    description:
      "Capture meals in seconds with a flow that feels native to real-world eating.",
  },
  {
    icon: Mic,
    title: "Voice meal input",
    description:
      "Log while commuting, cooking, or training without stopping to type.",
  },
  {
    icon: BarChart3,
    title: "Macro visibility",
    description:
      "Track calories, protein, carbs, fat, and fiber through clean visual summaries.",
  },
  {
    icon: TrendingUp,
    title: "Weekly insights",
    description:
      "Understand consistency, trends, and nutrition patterns with less mental load.",
  },
  {
    icon: Flame,
    title: "Streak-friendly UX",
    description:
      "The whole interface is shaped to remove friction and help habits stick.",
  },
  {
    icon: Shield,
    title: "Private and secure",
    description:
      "Health data deserves calm, trustworthy experiences backed by modern safeguards.",
  },
];

const testimonials = [
  {
    quote:
      "Logging meals finally feels quick enough to do every day, which made the biggest difference for me.",
    name: "Priya",
    role: "Busy professional",
  },
  {
    quote:
      "The macro view is clear without being intimidating. I always know where I stand by dinner.",
    name: "Marcus",
    role: "Strength training",
  },
  {
    quote:
      "The app feels supportive, not stressful. That made consistency easier than any tracker I used before.",
    name: "Anika",
    role: "Wellness focused",
  },
];

function AppStoreButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${compact ? "" : "sm:justify-center lg:justify-start"}`}
    >
      <Button className="h-12 w-full rounded-full bg-mauve-100 px-6 text-white shadow-[0_18px_40px_-24px_rgba(32,25,27,0.9)] hover:bg-mauve-200 sm:w-auto">
        <Apple className="mr-2 size-[18px]" />
        App Store
      </Button>
      <Button className="h-12 w-full rounded-full border border-mauve-800/10 bg-white px-6 text-mauve-100 shadow-[0_16px_30px_-24px_rgba(157,129,137,0.7)] hover:bg-powder-900 sm:w-auto">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mr-2 size-[18px]"
          fill="currentColor"
        >
          <path d="M3.609 2.943a1.15 1.15 0 0 1 1.194.048l11.417 7.03c.357.22.574.61.574 1.03 0 .42-.217.81-.574 1.03L4.803 19.11a1.15 1.15 0 0 1-1.756-.982V3.925c0-.4.207-.772.562-.982Z" />
          <path d="m17.73 12 2.66 1.639c.346.214.563.59.563 1 0 .41-.217.785-.563.999l-1.761 1.086a1.15 1.15 0 0 1-1.748-.98v-7.49L17.73 12Z" />
        </svg>
        Google Play
      </Button>
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Oatmeal logo"
            width={44}
            height={44}
            className="size-11 rounded-2xl shadow-[0_10px_28px_-18px_rgba(32,25,27,0.9)]"
          />
          <div>
            <div className="text-lg font-semibold tracking-tight text-mauve-100">
              Oatmeal
            </div>
            <div className="text-xs text-mauve-400">AI nutrition companion</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-mauve-300 lg:flex">
          <a className="transition hover:text-cherry-300" href="#story">
            Experience
          </a>
          <a className="transition hover:text-cherry-300" href="#features">
            Features
          </a>
          <a className="transition hover:text-cherry-300" href="#proof">
            Results
          </a>
          <a className="transition hover:text-cherry-300" href="#download">
            Download
          </a>
        </nav>

        <Button className="rounded-full bg-cherry-300 px-4 text-white hover:bg-cherry-200 sm:px-5 lg:inline-flex">
          Get the app
          <ArrowRight className="ml-2 size-4" />
        </Button>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-28 lg:pt-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top,#ffe5d9_0%,#fff5f7_38%,rgba(255,255,255,0)_74%)]" />
      <div className="pointer-events-none absolute left-[-6rem] top-36 h-64 w-64 rounded-full bg-cherry-500/15 blur-[90px]" />
      <div className="pointer-events-none absolute right-[-4rem] top-14 h-72 w-72 rounded-full bg-powder-400/30 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="max-w-2xl text-center lg:text-left">
          <Badge className="rounded-full border-cherry-600/20 bg-white/80 px-4 py-1.5 text-xs font-medium text-cherry-200 shadow-[0_14px_30px_-24px_rgba(244,172,183,0.9)]">
            <Sparkles className="mr-1 size-3" />
            Designed for calmer nutrition tracking
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-3xl text-[2.8rem] font-semibold leading-[0.95] tracking-[-0.05em] text-mauve-100 sm:text-6xl lg:text-7xl"
          >
            Nutrition tracking that feels beautifully easy to keep up with.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-xl text-base leading-7 text-mauve-300 sm:text-lg lg:mx-0"
          >
            Oatmeal helps you log meals with text, voice, or photos, track
            macros with clarity, and build healthier consistency without adding
            noise to your day.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.18,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8"
          >
            <AppStoreButtons />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.24,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 grid gap-4 sm:grid-cols-3"
          >
            {[
              ["50K+", "active users"],
              ["2M+", "meals logged"],
              ["4.9", "average rating"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-[1.6rem] border border-white/80 bg-white/75 p-4 shadow-[0_22px_40px_-32px_rgba(32,25,27,0.55)] backdrop-blur-sm"
              >
                <div className="text-2xl font-semibold tracking-tight text-mauve-100">
                  {value}
                </div>
                <div className="mt-1 text-sm text-mauve-400">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [11, -11]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), {
    stiffness: 140,
    damping: 18,
  });

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetTilt() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="relative flex min-h-[26rem] items-center justify-center sm:min-h-[30rem] lg:min-h-[34rem]">
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                y: [0, -10, 0],
              }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-2 top-12 hidden z-10 rounded-[1.4rem] border border-white/75 bg-white/80 p-4 shadow-[0_30px_60px_-40px_rgba(32,25,27,0.55)] backdrop-blur-sm md:block"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-powder-800 p-2 text-cherry-300">
            <Camera className="size-4" />
          </div>
          <div>
            <div className="text-sm font-medium text-mauve-100">Photo log</div>
            <div className="text-xs text-mauve-400">Snap, review, save</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                y: [0, 12, 0],
              }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 right-0 hidden w-52 z-10 rounded-[1.5rem] border border-white/75 bg-white/85 p-4 shadow-[0_28px_60px_-40px_rgba(32,25,27,0.55)] backdrop-blur-sm md:block"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-mauve-400">
            Today&apos;s macros
          </span>
          <BarChart3 className="size-4 text-cherry-300" />
        </div>
        <div className="mt-3 space-y-3">
          {[
            ["Calories", "1,420", "67%"],
            ["Protein", "82g", "74%"],
            ["Fiber", "24g", "60%"],
          ].map(([label, value, width]) => (
            <div key={label}>
              <div className="mb-1 flex items-center justify-between text-xs text-mauve-300">
                <span>{label}</span>
                <span className="font-medium text-mauve-100">{value}</span>
              </div>
              <div className="h-2 rounded-full bg-alabaster-700">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-cherry-300 to-powder-300"
                  style={{ width }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        className="relative scale-[0.88] [transform-style:preserve-3d] sm:scale-100"
      >
        <div className="absolute inset-[-2.5rem] rounded-[4rem] bg-[radial-gradient(circle,#f4acb740_0%,#ffe5d950_35%,transparent_72%)] blur-3xl" />
        <div className="absolute inset-x-12 bottom-[-2rem] h-20 rounded-full bg-mauve-100/20 blur-3xl" />
        <PhoneShell>
          <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-[linear-gradient(180deg,#fffaf8_0%,#fff5f7_55%,#ffffff_100%)]">
            <Image
              src="/screenshots/splash.png"
              alt="Oatmeal app preview"
              fill
              priority
              className="object-cover object-top"
            />
          </div>
        </PhoneShell>
      </motion.div>
    </div>
  );
}

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[29rem] w-[14.5rem] rounded-[2.4rem] border-[6px] border-[#211a1c] bg-[#211a1c] p-1.5 shadow-[0_40px_90px_-42px_rgba(32,25,27,0.85)] sm:h-[34rem] sm:w-[17rem] sm:rounded-[2.75rem] sm:border-[7px] lg:h-[39rem] lg:w-[19.5rem]">
      <div className="absolute left-1/2 top-2 z-0 h-6 w-24 -translate-x-1/2 rounded-full bg-[#211a1c] sm:h-7 sm:w-28" />
      <div className="absolute right-[0.9rem] top-24 h-16 w-1 rounded-full bg-[#3b3033] sm:right-[1.05rem] sm:top-28 sm:h-20" />
      <div className="absolute left-[-0.4rem] top-20 h-12 w-1 rounded-full bg-[#3b3033] sm:left-[-0.45rem] sm:top-24 sm:h-14" />
      <div className="absolute left-[-0.4rem] top-34 h-16 w-1 rounded-full bg-[#3b3033] sm:left-[-0.45rem] sm:top-40 sm:h-20" />
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-white sm:rounded-[2.25rem]">
        {children}
      </div>
    </div>
  );
}

function StorySectionBlock({
  section,
  index,
  isActive,
  onActivate,
}: {
  section: StorySection;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, {
    margin: "-35% 0px -35% 0px",
  });

  useEffect(() => {
    if (inView) onActivate();
  }, [inView, onActivate]);

  return (
    <section
      ref={ref}
      id={section.id}
      className="scroll-mt-24 py-8 sm:py-10 lg:min-h-[76vh] lg:py-18 xl:min-h-[82vh] xl:py-24"
    >
      <motion.div
        initial={{ opacity: 0.35, y: 24 }}
        animate={{ opacity: isActive ? 1 : 0.5, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ backgroundImage: section.background }}
        className="rounded-[1.75rem] border border-white/70 p-6 shadow-[0_32px_80px_-56px_rgba(32,25,27,0.55)] backdrop-blur-sm sm:p-7 lg:rounded-[2rem] lg:p-9"
      >
        <div className="text-xs font-medium uppercase tracking-[0.24em] text-cherry-200">
          {String(index + 1).padStart(2, "0")} / {section.eyebrow}
        </div>
        <h2 className="mt-4 max-w-xl text-[1.9rem] font-semibold tracking-[-0.04em] text-mauve-100 sm:text-4xl">
          {section.title}
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-mauve-300 sm:text-base">
          {section.description}
        </p>
        <div className="mt-7 space-y-3">
          {section.points.map((point) => (
            <div key={point} className="flex items-start gap-3">
              <div className="mt-0.5 rounded-full bg-white/85 p-1 text-cherry-300 shadow-sm">
                <Check className="size-3.5" />
              </div>
              <p className="text-sm leading-6 text-mauve-200">{point}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function StoryPhone({ active }: { active: StorySection }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const floatY = useTransform(scrollYProgress, [0, 0.5, 1], [34, 0, -34]);
  const orbit = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const reverseOrbit = useTransform(orbit, (value) => -value);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:max-w-[32rem]"
    >
      <motion.div
        style={reduceMotion ? undefined : { x: orbit }}
        className="pointer-events-none absolute left-4 top-12 z-20 hidden rounded-[1.4rem] border border-white/70 bg-white/80 p-4 backdrop-blur-lg lg:block"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-pink-800 p-2 text-cherry-300">
            <Utensils className="size-4" />
          </div>
          <div>
            <div className="text-sm font-medium text-mauve-100">Quick add</div>
            <div className="text-xs text-mauve-400">
              Breakfast saved in 3 taps
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { x: reverseOrbit }}
        className="pointer-events-none absolute bottom-8 right-0 hidden w-48 z-20 rounded-[1.5rem] border border-white/70 bg-white/85 p-4 backdrop-blur-lg lg:block"
      >
        <div className="text-xs uppercase tracking-[0.22em] text-mauve-400">
          Momentum
        </div>
        <div className="mt-2 text-3xl font-semibold tracking-tight text-mauve-100">
          12
        </div>
        <div className="text-sm text-mauve-400">day streak</div>
      </motion.div>

      <motion.div
        style={reduceMotion ? undefined : { y: floatY }}
        className="relative z-10 flex justify-center"
      >
        <div className="absolute inset-x-14 top-8 h-20 rounded-full bg-cherry-500/20 blur-3xl sm:inset-x-20 sm:h-24" />
        <div className="absolute inset-x-12 bottom-[-1rem] h-14 rounded-full bg-mauve-100/20 blur-3xl sm:inset-x-16 sm:h-16" />
        <PhoneShell>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.screen}
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <PhoneScreen screen={active.screen} />
            </motion.div>
          </AnimatePresence>
        </PhoneShell>
      </motion.div>
    </div>
  );
}

function AppStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="story"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge className="rounded-full border-cherry-600/20 bg-white px-4 py-1.5 text-xs font-medium text-cherry-200">
            Scroll the experience
          </Badge>
          <h2 className="mt-5 text-[2.35rem] font-semibold tracking-[-0.05em] text-mauve-100 sm:text-5xl">
            A landing page that moves with the product story.
          </h2>
          <p className="mt-4 text-base leading-7 text-mauve-300">
            Each section highlights a different part of Oatmeal while the phone
            transitions in sync, creating a stronger sense of depth, flow, and
            continuity.
          </p>
        </div>

        <div className="mt-12 grid gap-10 xl:mt-16 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="xl:order-2 xl:sticky xl:top-28">
            <StoryPhone active={storySections[activeIndex]} />
          </div>

          <div className="xl:order-1">
            {storySections.map((section, index) => (
              <StorySectionBlock
                key={section.id}
                section={section}
                index={index}
                isActive={index === activeIndex}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneScreen({ screen }: { screen: StorySection["screen"] }) {
  if (screen === "capture") return <CaptureScreen />;
  if (screen === "macros") return <MacrosScreen />;
  if (screen === "insights") return <InsightsScreen />;
  return <CoachScreen />;
}

function PhoneTopBar() {
  return (
    <div className="flex items-center justify-between px-5 pb-3 pt-5 text-[11px] font-medium text-mauve-300">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-4 rounded-sm border border-current" />
        <span className="h-2.5 w-2.5 rounded-full bg-current" />
      </div>
    </div>
  );
}

function CaptureScreen() {
  return (
    <div className="h-full bg-[linear-gradient(180deg,#fff8f5_0%,#fff6f8_100%)] text-mauve-100">
      <PhoneTopBar />
      <div className="px-4 sm:px-5">
        <div className="rounded-[1.6rem] bg-white/90 p-4 shadow-[0_18px_40px_-30px_rgba(32,25,27,0.55)]">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-mauve-400">
                Today
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                Log your lunch
              </h3>
            </div>
            <div className="rounded-2xl bg-powder-900 p-2 text-cherry-300">
              <Camera className="size-4" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
            {[
              { Icon: Camera, label: "Photo" },
              { Icon: Mic, label: "Voice" },
              { Icon: Utensils, label: "Text" },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-powder-500 bg-powder-900/70 px-3 py-3 text-center"
              >
                <Icon className="mx-auto size-4 text-cherry-300" />
                <div className="mt-2 font-medium text-mauve-200">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-[1.7rem] bg-mauve-100 p-4 text-white shadow-[0_20px_40px_-30px_rgba(32,25,27,0.75)]">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span>Recent meal</span>
            <span>2 min ago</span>
          </div>
          <div className="mt-3 text-lg font-medium">Chicken rice bowl</div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            {["520 cal", "38g protein", "44g carbs", "18g fat"].map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-white/12 px-3 py-1.5 text-white/90"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {[
            ["Breakfast", "Greek yogurt + berries", "410 cal"],
            ["Snack", "Protein shake", "220 cal"],
          ].map(([label, meal, calories]) => (
            <div
              key={label}
              className="rounded-[1.35rem] border border-white/80 bg-white/88 p-4 shadow-[0_16px_32px_-28px_rgba(32,25,27,0.45)]"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-mauve-400">
                    {label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-mauve-100">
                    {meal}
                  </div>
                </div>
                <div className="text-sm text-cherry-200">{calories}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MacrosScreen() {
  return (
    <div className="h-full bg-[linear-gradient(180deg,#fff5f7_0%,#fffdfc_100%)] text-mauve-100">
      <PhoneTopBar />
      <div className="px-4 pb-5 sm:px-5">
        <div className="rounded-[1.8rem] bg-white/92 p-5 shadow-[0_18px_42px_-28px_rgba(32,25,27,0.5)]">
          <div className="text-xs uppercase tracking-[0.22em] text-mauve-400">
            Daily overview
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div>
              <div className="text-3xl font-semibold tracking-tight text-mauve-100 sm:text-4xl">
                1,420
              </div>
              <div className="text-sm text-mauve-400">of 2,100 calories</div>
            </div>
            <MacroRing />
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {[
            {
              label: "Protein",
              value: "82g",
              width: "74%",
              gradient: "linear-gradient(90deg, #f4acb7 0%, #eb6478 100%)",
            },
            {
              label: "Carbs",
              value: "145g",
              width: "61%",
              gradient: "linear-gradient(90deg, #ffe5d9 0%, #ffa67c 100%)",
            },
            {
              label: "Fat",
              value: "48g",
              width: "69%",
              gradient: "linear-gradient(90deg, #ffcad4 0%, #ff708a 100%)",
            },
            {
              label: "Fiber",
              value: "24g",
              width: "60%",
              gradient: "linear-gradient(90deg, #a6bdaf 0%, #739781 100%)",
            },
          ].map(({ label, value, width, gradient }) => (
            <div
              key={label}
              className="rounded-[1.4rem] border border-white/80 bg-white/90 p-4"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-mauve-100">{label}</span>
                <span className="text-mauve-300">{value}</span>
              </div>
              <div className="mt-3 h-2.5 rounded-full bg-alabaster-700">
                <div
                  className="h-2.5 rounded-full"
                  style={{ backgroundImage: gradient, width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MacroRing() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[conic-gradient(#f4acb7_0_68%,#ffe5d9_68%_100%)] p-2 sm:h-24 sm:w-24">
      <div className="absolute inset-2 rounded-full bg-white" />
      <div className="relative text-center">
        <div className="text-lg font-semibold text-mauve-100">68%</div>
        <div className="text-[10px] uppercase tracking-[0.18em] text-mauve-400">
          target
        </div>
      </div>
    </div>
  );
}

function InsightsScreen() {
  return (
    <div className="h-full bg-[linear-gradient(180deg,#ffffff_0%,#f7f9f8_100%)] text-mauve-100">
      <PhoneTopBar />
      <div className="px-4 pb-6 sm:px-5">
        <div className="rounded-[1.7rem] bg-mauve-100 p-5 text-white shadow-[0_22px_44px_-30px_rgba(32,25,27,0.7)]">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/65">
            <span>Consistency</span>
            <Zap className="size-4" />
          </div>
          <div className="mt-3 text-3xl font-semibold tracking-tight">87</div>
          <div className="text-sm text-white/75">weekly nutrition score</div>

          <div className="mt-5 grid grid-cols-7 items-end gap-2">
            {[42, 66, 58, 81, 74, 88, 69].map((height, index) => (
              <div key={height} className="space-y-2 text-center text-[10px]">
                <div
                  className={`rounded-full bg-gradient-to-t ${
                    index > 4
                      ? "from-powder-300 to-cherry-300"
                      : "from-white/30 to-white/65"
                  }`}
                  style={{ height: `${height}px` }}
                />
                <span className="text-white/55">
                  {["M", "T", "W", "T", "F", "S", "S"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          <div className="rounded-[1.4rem] border border-white/80 bg-white/95 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-mauve-100">
                Calorie alignment
              </span>
              <span className="text-sm text-cherry-200">On track</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-alabaster-700">
              <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-cherry-300 to-powder-300" />
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-white/80 bg-white/95 p-4">
            <div className="text-sm font-medium text-mauve-100">
              Weekly pattern
            </div>
            <p className="mt-2 text-sm leading-6 text-mauve-400">
              Protein stayed strong on workout days. Dinner calories were most
              consistent this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CoachScreen() {
  return (
    <div className="h-full bg-[linear-gradient(180deg,#fffaf8_0%,#fff4f7_100%)] text-mauve-100">
      <PhoneTopBar />
      <div className="px-4 pb-6 sm:px-5">
        <div className="rounded-[1.75rem] bg-white/95 p-4 shadow-[0_20px_48px_-28px_rgba(32,25,27,0.45)]">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cherry-800 p-2 text-cherry-300">
              <Sparkles className="size-4" />
            </div>
            <div>
              <div className="text-sm font-medium text-mauve-100">
                Oatmeal AI
              </div>
              <div className="text-xs text-mauve-400">
                Context-aware nutrition support
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="max-w-[82%] rounded-[1.5rem] rounded-bl-md bg-white px-4 py-3 text-sm leading-6 text-mauve-300 shadow-[0_18px_36px_-30px_rgba(32,25,27,0.45)]">
            You are trending under protein this afternoon. Want dinner ideas
            that fit the rest of your macros?
          </div>
          <div className="ml-auto max-w-[78%] rounded-[1.5rem] rounded-br-md bg-cherry-300 px-4 py-3 text-sm leading-6 text-white shadow-[0_18px_36px_-30px_rgba(244,172,183,0.85)]">
            Yes, something quick and high protein.
          </div>
          <div className="max-w-[84%] rounded-[1.5rem] rounded-bl-md bg-white px-4 py-3 text-sm leading-6 text-mauve-300 shadow-[0_18px_36px_-30px_rgba(32,25,27,0.45)]">
            Try a salmon rice bowl or Greek yogurt parfait. Both keep dinner
            simple and support your daily target.
          </div>
        </div>

        <div className="mt-5 rounded-[1.5rem] bg-mauve-100 p-4 text-white">
          <div className="text-xs uppercase tracking-[0.2em] text-white/65">
            Helpful today
          </div>
          <div className="mt-3 grid gap-2">
            {[
              "Protein-focused dinner ideas",
              "Adjust tomorrow's calorie goal",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white/10 px-3 py-3 text-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section
      id="features"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end lg:gap-10">
          <div>
            <Badge className="rounded-full border-cherry-600/20 bg-white px-4 py-1.5 text-xs font-medium text-cherry-200">
              Feature architecture
            </Badge>
            <h2 className="mt-5 max-w-lg text-[2.3rem] font-semibold tracking-[-0.05em] text-mauve-100 sm:text-5xl">
              Premium structure, still grounded in your product.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-mauve-300">
              The redesign focuses on clarity, stronger visual rhythm, and more
              intentional hierarchy so visitors understand Oatmeal faster and
              feel the product quality earlier.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {featureCards.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                className="group rounded-[1.8rem] border border-white/80 bg-white/80 p-6 shadow-[0_28px_60px_-46px_rgba(32,25,27,0.55)] backdrop-blur-sm"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#fff0ea_0%,#fff5f7_100%)] text-cherry-300 shadow-inner">
                  <feature.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-mauve-100">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-mauve-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section
      id="proof"
      className="overflow-hidden bg-[linear-gradient(180deg,#fff8f6_0%,#ffffff_100%)] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[1.75rem] border border-white/80 bg-mauve-100 p-6 text-white shadow-[0_34px_80px_-52px_rgba(32,25,27,0.7)] sm:p-8 lg:rounded-[2rem] lg:p-10">
            <div className="text-xs uppercase tracking-[0.24em] text-white/55">
              Why it converts better
            </div>
            <h2 className="mt-5 text-[1.95rem] font-semibold tracking-[-0.04em] sm:text-4xl">
              Cleaner UX makes the product promise easier to trust.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["01", "Clearer hierarchy"],
                ["02", "More product depth"],
                ["03", "Better flow to CTA"],
              ].map(([number, label]) => (
                <div key={label} className="rounded-[1.4rem] bg-white/10 p-4">
                  <div className="text-sm text-white/55">{number}</div>
                  <div className="mt-8 text-lg font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="rounded-[1.8rem] border border-white/80 bg-white/85 p-6 shadow-[0_28px_60px_-46px_rgba(32,25,27,0.48)]"
              >
                <div className="flex items-center gap-1 text-powder-300">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-mauve-300">
                  “{item.quote}”
                </p>
                <div className="mt-8">
                  <div className="font-medium text-mauve-100">{item.name}</div>
                  <div className="text-sm text-mauve-400">{item.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section
      id="download"
      className="px-4 pb-16 pt-6 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[1.9rem] border border-white/80 bg-[linear-gradient(135deg,#9d8189_0%,#f4acb7_48%,#ffe5d9_100%)] p-6 shadow-[0_38px_100px_-54px_rgba(32,25,27,0.7)] sm:p-8 lg:rounded-[2.25rem] lg:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.22),transparent_28%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div className="max-w-xl">
              <Badge className="rounded-full border-white/20 bg-white/12 px-4 py-1.5 text-xs font-medium text-white">
                Ready to launch
              </Badge>
              <h2 className="mt-5 text-[2.35rem] font-semibold tracking-[-0.05em] text-white sm:text-5xl">
                A more polished first impression for Oatmeal.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/80">
                The new landing experience leans into your existing palette,
                sharpens the product story, and gives the phone mockup a more
                cinematic role throughout the scroll.
              </p>
              <div className="mt-8">
                <AppStoreButtons compact />
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-2, 1.5, -2] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="scale-[0.88] rounded-[2rem]  p-2.5  sm:scale-100 sm:rounded-[2.2rem] sm:p-3"
              >
                <PhoneShell>
                  <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-white">
                    <Image
                      src="/screenshots/splash.png"
                      alt="Oatmeal app splash screen"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </PhoneShell>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-mauve-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Oatmeal logo"
            width={32}
            height={32}
            className="size-8 rounded-xl"
          />
          <span className="text-mauve-300">Oatmeal</span>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href="#story" className="transition hover:text-cherry-300">
            Experience
          </a>
          <a href="#features" className="transition hover:text-cherry-300">
            Features
          </a>
          <a href="#proof" className="transition hover:text-cherry-300">
            Results
          </a>
          <a href="#download" className="transition hover:text-cherry-300">
            Download
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="bg-[linear-gradient(180deg,#fffaf8_0%,#f7f9f8_55%,#ffffff_100%)] text-foreground">
      <Navbar />
      <HeroSection />
      <AppStorySection />
      <FeaturesSection />
      <ProofSection />
      <DownloadSection />
      <Footer />
    </main>
  );
}

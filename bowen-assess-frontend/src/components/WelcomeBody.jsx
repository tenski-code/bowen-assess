import React from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Link2,
  Radar,
  Sparkles,
  UserPlus,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const steps = [
  {
    step: "01",
    title: "Sign Up",
    description:
      "Create your Bowen Assess account in seconds with your email and password.",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "Connect Portal",
    description:
      "Link your SSHUB student credentials and pick your default rating score and comment.",
    icon: Link2,
  },
  {
    step: "03",
    title: "Scan & Assess",
    description:
      "Scan your registered courses and submit all pending assessments in one click.",
    icon: Radar,
  },
];

const faqs = [
  {
    question: "Is Bowen Assess really 100% free?",
    answer:
      "Yes! Unlike other tools charging per course, Bowen Assess is completely free with zero hidden fees, subscriptions, or paywalls.",
  },
  {
    question: "Is my SSHUB password safe?",
    answer:
      "Your credentials are only used to establish your portal session so the scanner can fetch your courses and submit your chosen ratings. You can disconnect anytime.",
  },
  {
    question: "Can I customize the ratings and comments submitted?",
    answer:
      "Yes. Head over to the Preferences page before scanning to set your default rating (1 to 5) and your custom comment box text.",
  },
  {
    question: "What happens if I have already assessed some courses?",
    answer:
      "The portal scanner automatically filters out completed courses and only displays the ones that still have pending assessable fields.",
  },
];

export function WelcomeBody({ user }) {
  return (
    <main className="flex flex-col">
      {/* =========================================================
          1. HERO SECTION + UI PREVIEW ILLUSTRATION
      ========================================================= */}
      <section className="relative overflow-hidden border-b border-border/60 bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="mb-6 gap-1.5 px-3 py-1 text-xs font-medium"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Built for Bowen Students • 100% Free
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
              Course assessments, done in seconds—not hours.
            </h1>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Stop clicking through endless forms every semester. Connect your
              SSHUB portal, set your default preferences, and clear every
              pending course assessment effortlessly.
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {!user ? (
                <>
                  <Button asChild size="lg" className="w-full rounded-full px-8 sm:w-auto">
                    <Link to="/register">
                      Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="w-full rounded-full px-8 sm:w-auto"
                  >
                    <a href="#how-it-works">See How It Works</a>
                  </Button>
                </>
              ) : (
                <Button asChild size="lg" className="w-full rounded-full px-8 sm:w-auto">
                  <Link to="/dashboard">
                    Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>

          {/* Crisp UI Mockup Card */}
          <div className="mx-auto mt-14 max-w-2xl">
            <div className="rounded-2xl border border-border/80 bg-muted/30 p-3 shadow-sm sm:p-4">
              <div className="rounded-xl border border-border/60 bg-background p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    bowenassess.site/preview
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {[
                    { code: "SEN 201", title: "Software Engineering Principles", done: true },
                    { code: "CSC 203", title: "Data Structures & Algorithms", done: true },
                    { code: "GST 201", title: "Entrepreneurship Studies", done: false },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/20 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded bg-foreground px-2 py-0.5 font-mono text-[11px] font-semibold text-background">
                          {item.code}
                        </span>
                        <span className="text-xs font-medium text-foreground sm:text-sm">
                          {item.title}
                        </span>
                      </div>

                      {item.done ? (
                        <Badge variant="secondary" className="gap-1 text-[11px]">
                          <CheckCircle2 className="h-3 w-3 text-foreground" />
                          Assessed
                        </Badge>
                      ) : (
                        <span className="rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background">
                          Assess Course
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. HOW IT WORKS (3 Concise Steps)
      ========================================================= */}
      <section
        id="how-it-works"
        className="scroll-mt-16 border-b border-border/60 bg-muted/20 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How it Works
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Three simple steps from login to exam clearance
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="relative border-border/60 bg-background shadow-sm transition-colors hover:border-foreground/30"
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-foreground text-background">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-sm font-bold text-muted-foreground">
                        {item.step}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

            {/* =========================================================
          3. PRICING ("Guess what? It's Free!")
      ========================================================= */}
      <section
        id="pricing"
        className="scroll-mt-16 border-b border-border/60 bg-background py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              No hidden charges. No semester subscriptions.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-md">
            <Card className="border-2 border-foreground shadow-md">
              <CardHeader className="space-y-2 pb-6 text-center">
                <div className="mx-auto w-fit">
                  <Badge className="gap-1 bg-foreground text-background">
                    <Zap className="h-3 w-3" />
                    Guess what? It&apos;s Free!
                  </Badge>
                </div>

                <CardTitle className="pt-2 text-4xl font-extrabold tracking-tight">
                  ₦0
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}
                    / forever
                  </span>
                </CardTitle>

                <CardDescription>
                  Everything unlocked for every Bowen student—no payment
                  required.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3 border-t border-border/60 pt-6">
                {[
                  "Unlimited course portal scans",
                  "One-click course assessment",
                  "Custom default ratings & comments",
                  "Instant assessment status tracking",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                      <Check className="h-3 w-3" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-4">
                <Button asChild size="lg" className="w-full rounded-full">
                  <Link to={!user ? "/register" : "/dashboard"}>
                    {!user
                      ? "Create Free Account"
                      : "Open Dashboard"}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. FAQ (Expanding Accordion Bubbles)
      ========================================================= */}
      <section
        id="faq"
        className="scroll-mt-16 bg-muted/20 py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Quick answers before you scan your portal
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border/60 bg-background px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-sm font-semibold text-foreground hover:no-underline sm:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  )
}


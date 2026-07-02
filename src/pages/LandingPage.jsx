import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles, Zap, ArrowRight } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar.jsx'
import { Footer } from '../components/layout/Footer.jsx'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { IllustrationCard } from '../components/ui/IllustrationCard.jsx'
import { HeroIllustration } from '../illustrations/HeroIllustration.jsx'
import { FloatingBlobs } from '../illustrations/FloatingBlobs.jsx'

const features = [
  {
    icon: ShieldCheck,
    title: 'Bank-grade security',
    description: 'Every session is protected with modern token-based authentication and encrypted storage.',
  },
  {
    icon: Zap,
    title: 'Instant access',
    description: 'Passwordless-feeling flows with social login, auto-login, and persistent sessions.',
  },
  {
    icon: Sparkles,
    title: 'Delightful by design',
    description: 'Every interaction — from a keystroke to a sign-out — is considered and animated.',
  },
]

export function LandingPage() {
  return (
    <div className="relative overflow-hidden bg-surface-soft dark:bg-surface-dark">
      <FloatingBlobs />
      <div className="relative z-10">
        <Navbar />

        {/* hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Authentication, reimagined
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Sign in feels like <span className="text-gradient">arriving somewhere nice.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-slate-500 dark:text-slate-400">
              A complete, production-ready auth experience — glassy cards, living gradients,
              and validation that talks to you instead of at you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg">
                  Create an account <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">Log in</Button>
              </Link>
            </div>
          </motion.div>

          <IllustrationCard className="mx-auto w-full max-w-md">
            <HeroIllustration />
          </IllustrationCard>
        </section>

        {/* features */}
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient">
                  <feature.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { ShieldCheck, Clock, Mail, User } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar.jsx'
import { Footer } from '../components/layout/Footer.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Avatar } from '../components/ui/Avatar.jsx'
import { FloatingBlobs } from '../illustrations/FloatingBlobs.jsx'
import { useAuth } from '../hooks/useAuth.js'

export function DashboardPage() {
  const { user } = useAuth()
  const fullName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() || user?.email

  const stats = [
    { icon: ShieldCheck, label: 'Account status', value: 'Verified' },
    { icon: Clock, label: 'Member since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Today' },
    { icon: Mail, label: 'Email', value: user?.email ?? '—' },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-surface-soft dark:bg-surface-dark">
      <FloatingBlobs />
      <div className="relative z-10">
        <Navbar />

        <main className="mx-auto max-w-5xl px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <Avatar name={fullName} size="lg" />
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight">
                Welcome back, {user?.firstName || fullName}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Here's what's happening with your account.</p>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient-soft">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{stat.label}</p>
                <p className="mt-1 font-display text-lg font-semibold">{stat.value}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-6 p-6">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <h2 className="font-display text-lg font-semibold">Profile details</h2>
            </div>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Username</dt>
                <dd className="mt-1 text-sm font-medium">{user?.username ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">Phone</dt>
                <dd className="mt-1 text-sm font-medium">{user?.phone || '—'}</dd>
              </div>
            </dl>
          </Card>
        </main>

        <Footer />
      </div>
    </div>
  )
}

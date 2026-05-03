import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedRemind — Smart Medication Reminders & Refill Alerts',
  description: 'Never miss a dose or run out of medication. Smart reminders, refill predictions, and pharmacy integrations for patients with chronic conditions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c9c428a6-e7ae-49a4-9798-ea11e65954fe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

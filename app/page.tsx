export default function Home() {
  const faqs = [
    {
      q: 'How does the smart refill prediction work?',
      a: 'We track your dosage schedule and pill count to calculate exactly when you will run out, then alert you 7 days in advance so you can request a refill on time.'
    },
    {
      q: 'Which pharmacies do you integrate with?',
      a: 'We support CVS, Walgreens, Rite Aid, and any pharmacy using the SureScripts network. More integrations are added regularly.'
    },
    {
      q: 'Can caregivers manage medications for family members?',
      a: 'Yes. You can add dependents to your account and receive reminders and refill alerts on their behalf, with full caregiver dashboard access.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Health Tracking
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Smart medication reminders<br />
          <span className="text-[#58a6ff]">with refill alerts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Never miss a dose or run out of medication again. MedRemind tracks your schedule, predicts refill dates, and connects directly with your pharmacy.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $7/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No hidden fees.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '💊', title: 'Dose Reminders', desc: 'Timely alerts via email or SMS so you never skip a dose.' },
            { icon: '🔔', title: 'Refill Predictions', desc: 'Know exactly when to reorder before you run out.' },
            { icon: '🏥', title: 'Pharmacy Sync', desc: 'Connect with CVS, Walgreens, and 1,000+ pharmacies.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$7</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Unlimited medications',
              'Email & SMS reminders',
              'Smart refill predictions',
              'Pharmacy API integrations',
              'Caregiver access (up to 3)',
              'Priority support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e]">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} MedRemind. All rights reserved.
      </footer>
    </main>
  )
}

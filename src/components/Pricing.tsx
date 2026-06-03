import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '€199',
    period: '/mo',
    setup: '+ €750 Setup',
    scope: '1–3 properties',
    features: [
      'Guest auto-reply',
      'Cleaner reminders',
      'Basic Google Sheets dashboard',
    ],
    cta: 'Start Now',
    href: '#free-audit',
    featured: false,
  },
  {
    name: 'Growth',
    price: '€499',
    period: '/mo',
    setup: '+ €1,000 Setup',
    scope: '4–8 properties',
    features: [
      'Everything in Starter',
      '24/7 concierge',
      'Channel manager alerts',
    ],
    cta: 'Start Now',
    href: '#free-audit',
    featured: true,
  },
  {
    name: 'Professional',
    price: '€899',
    period: '/mo',
    setup: '+ €1,500 Setup',
    scope: '9–20 properties',
    features: [
      'Full automation',
      'Maintenance routing',
      'Weekly reports',
    ],
    cta: 'Start Now',
    href: '#free-audit',
    featured: false,
  },
];

const enterpriseFeatures = [
  'Full-Scale Operations System tailored to your existing tech stack',
  'End-to-end multi-tenant setup for massive property counts (30+ units)',
  'Custom localized system logic (Italian-first, regional protocols)',
  'Direct API syncs with your chosen property management system (PMS)',
  'Dedicated instance deployment on isolated server infrastructure',
  '24/7 Priority engineering support and SLA guarantees',
];

const Pricing = () => {
  return (
    <section id="pricing" className="section-padding">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-14"
        >
          <p className="section-label">Pricing</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-3">
            Transparent Plans That Scale With You
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Pick the package that matches your portfolio. Upgrade anytime.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col p-7 glass-card-hover ${tier.featured ? 'lg:scale-[1.04] lg:-my-2' : ''}`}
              style={tier.featured ? { borderColor: 'rgba(59,130,246,0.45)', boxShadow: '0 0 40px rgba(59,130,246,0.18)' } : undefined}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-7 px-2 py-1 text-[10px] tracking-widest uppercase font-mono-label bg-primary text-primary-foreground rounded-[3px]">
                  Most Popular
                </span>
              )}
              <h3 className="font-display font-bold text-xl text-foreground mb-1">{tier.name}</h3>
              <p className="text-xs text-muted-foreground font-mono-label mb-5 uppercase tracking-widest">
                {tier.scope}
              </p>
              <div className="mb-1 flex items-baseline gap-1">
                <span className="font-display font-bold text-4xl text-foreground">{tier.price}</span>
                <span className="text-muted-foreground text-sm">{tier.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{tier.setup}</p>

              <ul className="space-y-3 text-sm flex-1 mb-6">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.href}
                className={tier.featured ? 'btn-primary w-full inline-block text-center' : 'w-full inline-block text-center px-[26px] py-[13px] rounded-[3px] border border-[rgba(255,255,255,0.07)] text-foreground font-semibold text-sm hover:bg-secondary transition-all'}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Enterprise tier */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mt-10 p-[1px] rounded-[14px]"
          style={{
            background: 'linear-gradient(135deg, rgba(168,85,247,0.6), rgba(212,175,55,0.5), rgba(168,85,247,0.6))',
            boxShadow: '0 0 60px rgba(168,85,247,0.18)',
          }}
        >
          <div className="rounded-[13px] p-8 md:p-10 bg-card/90 backdrop-blur-xl">
            <div className="grid md:grid-cols-5 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="inline-flex items-center gap-2 px-2 py-1 rounded-[3px] mb-4 border" style={{ borderColor: 'rgba(212,175,55,0.45)' }}>
                  <Sparkles size={12} className="text-accent" />
                  <span className="font-mono-label text-[10px] tracking-widest uppercase text-accent">
                    Enterprise
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">
                  Custom Enterprise OS
                </h3>
                <p className="text-muted-foreground mb-6">
                  For large-scale hosts, boutique hotels, and luxury portfolio managers looking for a fully autonomous operation.
                </p>
                <div className="mb-6">
                  <span className="font-display font-bold text-2xl text-foreground">Contact Sales</span>
                  <p className="text-xs text-muted-foreground font-mono-label mt-1 tracking-widest uppercase">
                    Custom Pricing
                  </p>
                </div>
                <a
                  href="#contact"
                  className="inline-block btn-primary"
                  style={{
                    background: 'linear-gradient(135deg, hsl(217 91% 60%), rgb(168,85,247))',
                    boxShadow: '0 0 28px rgba(168,85,247,0.35)',
                  }}
                >
                  Apply for Custom Build
                </a>
              </div>
              <ul className="md:col-span-3 grid sm:grid-cols-2 gap-3 text-sm">
                {enterpriseFeatures.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check size={16} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
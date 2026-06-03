import { motion } from 'framer-motion';
import { MessageCircle, CalendarClock, Wrench, AlertOctagon } from 'lucide-react';
import FlipCard from './FlipCard';

const cards = [
  {
    Icon: MessageCircle,
    front: 'Drowning in Guest Messages at 2 AM?',
    backTitle: '24/7 Guest Concierge',
    backBody: 'Auto-replies for check-in, WiFi, and FAQs via WhatsApp. Zero delay.',
  },
  {
    Icon: CalendarClock,
    front: 'Cleaner Coordination Chaos?',
    backTitle: 'Automated Routing System',
    backBody: 'Auto-assigns cleaners post-checkout, sends reminders, and requires photo proof.',
  },
  {
    Icon: Wrench,
    front: 'Maintenance Nightmares?',
    backTitle: 'Smart Escalation',
    backBody: 'Logs guest issues automatically, assigns to your maintenance team, and tracks resolution.',
  },
  {
    Icon: AlertOctagon,
    front: 'Double-Booking Anxiety?',
    backTitle: 'Read-Only Channel Monitoring',
    backBody: 'Scans your calendar every 2 hours and alerts you to overlaps. Zero write-liability.',
  },
];

const CoreServices = () => {
  return (
    <section id="core-services" className="section-padding">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-14"
        >
          <p className="section-label">Core Services</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-3">
            What You Actually Get
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hover or tap any card to see how we solve it.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map(({ Icon, front, backTitle, backBody }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-64"
            >
              <FlipCard
                className="h-full"
                front={
                  <>
                    <Icon className="w-10 h-10 text-primary mb-4" />
                    <h3 className="font-display font-bold text-lg text-foreground leading-snug">
                      {front}
                    </h3>
                  </>
                }
                back={
                  <>
                    <p className="font-mono-label text-[11px] tracking-[0.15em] uppercase text-primary mb-2">
                      Solution
                    </p>
                    <h4 className="font-display font-bold text-lg text-foreground mb-2">
                      {backTitle}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{backBody}</p>
                  </>
                }
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Send, Instagram } from 'lucide-react';

// The other public GetForce websites. Each one carries the same block.
const sites = {
  en: {
    title: "Other GetForce programs",
    links: [
      { href: "https://getforce.org/en", label: "Vibe coding course in Kyrgyzstan" },
      { href: "https://courses.getforce.org/", label: "All GetForce courses" },
      { href: "https://android.getforce.org/", label: "Android app development course" },
      { href: "https://vip.getforce.org/", label: "1:1 VIP accelerator for founders" },
      { href: "https://www.geo.getforce.org/en/", label: "SEO & GEO for businesses" },
      { href: "https://aisatuu.getforce.org/", label: "Satuu AI assistant for WhatsApp" },
      { href: "https://www.aimugalim.getforce.org/", label: "AI Mugalim: AI course for teachers" },
      { href: "https://www.games.getforce.dev/", label: "Oyun Menen Bilim: classroom games" },
    ],
  },
  ru: {
    title: "Другие проекты GetForce",
    links: [
      { href: "https://getforce.org/", label: "Курс вайб-кодинга в Кыргызстане" },
      { href: "https://courses.getforce.org/", label: "Все курсы GetForce" },
      { href: "https://android.getforce.org/", label: "Курс по созданию Android-приложений" },
      { href: "https://vip.getforce.org/", label: "VIP-акселератор 1:1 для фаундеров" },
      { href: "https://www.geo.getforce.org/", label: "SEO и GEO для бизнеса" },
      { href: "https://aisatuu.getforce.org/", label: "Satuu AI — ассистент для WhatsApp" },
      { href: "https://www.aimugalim.getforce.org/", label: "AI Мугалим — курс ИИ для учителей" },
      { href: "https://www.games.getforce.dev/", label: "Оюн менен билим — игры для уроков" },
    ],
  },
};

const FooterSection = () => {
  const { t, lang } = useLanguage();
  const other = sites[lang];

  const links = [
    { href: 'https://wa.me/996700264555', icon: MessageCircle, label: t('footer.whatsapp'), color: 'text-accent' },
    { href: 'https://t.me/ai_bootcamp', icon: Send, label: t('footer.telegram'), color: 'text-primary' },
    { href: 'https://www.instagram.com/getforce_bootcamp/', icon: Instagram, label: t('footer.instagram'), color: 'text-foreground' },
  ];

  return (
    <footer className="pt-24 pb-12 px-6 border-t border-foreground/5">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
          {t('footer.title')}
        </h2>
        <p className="text-foreground/50 mb-12">{t('footer.question')}</p>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {links.map(({ href, icon: Icon, label, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-card/40 border border-foreground/10 backdrop-blur-xl text-sm font-bold tracking-wide hover:bg-card/60 transition-all ${color}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>

        <nav aria-label={other.title} className="mb-12 text-sm">
          <p className="mb-3 font-bold text-foreground">{other.title}</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {other.links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="text-foreground/60 hover:text-foreground transition-colors">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 font-bold">
          {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;

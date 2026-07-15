import Container from "./Container";
import Logo from "./Logo";
import { InstagramIcon, TwitterIcon, FacebookIcon, PinterestIcon } from "./icons/SocialIcons";
import { FOOTER_LINKS, SITE_NAME, SOCIAL_LINKS, WORKING_HOURS } from "@/constants";

const SOCIAL_ICONS = [InstagramIcon, TwitterIcon, FacebookIcon, PinterestIcon];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-caramel/20 bg-espresso-950 pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-serif-display text-[16vw] font-black leading-none text-cream/[0.025]"
      >
        COFFEE BAR
      </div>

      <Container className="relative flex flex-col gap-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <Logo />
              <span className="font-serif-display text-xl font-semibold text-cream">{SITE_NAME}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-cream/50">
              Crafting rare single-origin coffee since 1999. Roasted in small
              batches, served as ritual, shared with intention.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social, i) => {
                const Icon = SOCIAL_ICONS[i];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold">{group.title}</h4>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cream/55 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-gold">Hours</h4>
            <ul className="flex flex-col gap-3">
              {WORKING_HOURS.map((entry) => (
                <li key={entry.day} className="text-sm text-cream/55">
                  <span className="block text-cream/80">{entry.day}</span>
                  {entry.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-8 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream/70">Privacy Policy</a>
            <a href="#" className="hover:text-cream/70">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

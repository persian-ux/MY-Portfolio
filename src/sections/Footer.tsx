import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { NAV_ITEMS } from "../data/nav";

export function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/10 py-12" role="contentinfo">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-white">
            Rizwan Bhatti <span className="text-white/30">—</span>{" "}
            <span className="text-white/50">Full-Stack Web &amp; Mobile Developer</span>
          </p>
          <p className="mt-2 text-xs text-white/35">© 2026 Rizwan Bhatti. All rights reserved.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm text-white/45 transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-3">
          <a
            href="https://github.com/persian-ux"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/rizwan-bhatti-091119284/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="mailto:rb5212978@gmail.com"
            aria-label="Email"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { localizedPath } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "./Logo";
import {
  Mail,
  Globe,
  Sparkles,
} from "lucide-react";

import { translations } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { language } = useLanguage();

  const t =
    translations[language] ??
    translations.en;

  const current = t.footer;
  const router = useRouter();

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050509]">
      {/* Glow */}
      <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <Logo />

            <p className="mt-6 leading-8 text-white/60">
              {current.logoParagraph}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              {current.linksTitle}
            </h3>

            <div className="space-y-3 text-white/65">
              <button
                type="button"
                onClick={() => scrollToSection("features")}
                className="transition hover:text-white"
              >
                {current.links[0]}
              </button>

              <br />

              <button
                type="button"
                onClick={() => scrollToSection("ai")}
                className="transition hover:text-white"
              >
                {current.links[1]}
              </button>

              <br />

              <button
                type="button"
                onClick={() => scrollToSection("demo")}
                className="transition hover:text-white"
              >
                {current.links[2]}
              </button>

              <br />

              <button
                type="button"
                onClick={() => scrollToSection("faq")}
                className="transition hover:text-white"
              >
                {current.links[3]}
              </button>

              <br />

              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="transition hover:text-white"
              >
                {current.links[4]}
              </button>

              <div className="flex flex-col gap-2 pt-4 text-sm">
                <Link
                  href={localizedPath(
                    language,
                    "/legal/terms"
                  )}
                  className="hover:text-white hover:underline"
                >
                  {t.consent.terms}
                </Link>

                <Link
                  href={localizedPath(
                    language,
                    "/legal/privacy"
                  )}
                  className="hover:text-white hover:underline"
                >
                  {t.consent.privacy}
                </Link>

                <Link
                  href={localizedPath(
                    language,
                    "/legal/cookies"
                  )}
                  className="hover:text-white hover:underline"
                >
                  {t.consent.cookies}
                </Link>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xl font-bold">
              {current.contactTitle}
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-cyan-300"
                />

                <span className="text-white/70">
                  {current.email}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Globe
                  size={18}
                  className="text-cyan-300"
                />

                <span className="text-white/70">
                  {current.site}
                </span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div>
            <div
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-7
                backdrop-blur-xl
              "
            >
              <Sparkles
                className="mb-5 text-cyan-300"
                size={32}
              />

              <h3 className="text-2xl font-bold">
                {current.readyTitle}
              </h3>

              <p className="mt-4 leading-8 text-white/65">
                {current.readyDesc}
              </p>

              <button
                type="button"
                onClick={() =>
                  router.push(
                    localizedPath(
                      language,
                      "/coming-soon"
                    )
                  )
                }
                className="
                  mt-8
                  w-full
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  via-blue-500
                  to-cyan-400
                  py-4
                  font-bold
                  transition-all
                  hover:scale-105
                "
              >
                {current.ctaButton}
              </button>
            </div>
          </div>
        </div>

        <div
          className="
            mt-20
            flex
            items-center
            justify-center
            border-t
            border-white/10
            pt-8
          "
        >
          <span className="text-white/45">
            {current.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}

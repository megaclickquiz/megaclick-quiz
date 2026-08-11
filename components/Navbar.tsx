"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Gamepad2,
  Plus,
} from "lucide-react";

import Logo from "./Logo";
import {
  languages,
  translations,
} from "@/lib/translations";

import {
  useLanguage,
} from "./LanguageProvider";

import {
  localizedPath,
} from "@/lib/i18n";

import type {
  SupportedLanguage,
} from "@/lib/privacyConsent";

type MenuTarget =
  | {
      type: "home";
    }
  | {
      type: "section";
      id: string;
    };

const menuTargets: MenuTarget[] = [
  {
    type: "home",
  },
  {
    type: "section",
    id: "features",
  },
  {
    type: "section",
    id: "ai",
  },
  {
    type: "section",
    id: "ivr",
  },
  {
    type: "section",
    id: "demo",
  },
  {
    type: "section",
    id: "about",
  },
];

export default function Navbar() {
  const {
    language,
    changeLanguage,
  } = useLanguage();

  const router = useRouter();

  const [languageOpen, setLanguageOpen] =
    useState(false);

  const t =
    translations[language] ??
    translations.en;

  const current = t.nav;

  /*
   * Close the language menu when the user
   * clicks somewhere else on the page.
   */
  useEffect(() => {
    function handlePointerDown(
      event: PointerEvent
    ) {
      const target =
        event.target as HTMLElement | null;

      if (
        !target?.closest(
          "[data-language-menu]"
        )
      ) {
        setLanguageOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, []);

  function goHome() {
    const homePath =
      localizedPath(
        language,
        "/"
      );

    /*
     * If we are already on the localized
     * homepage, simply scroll to the top.
     */
    const currentPath =
      window.location.pathname;

    if (currentPath === homePath) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    router.push(homePath);
  }

  function scrollToSection(
    id: string
  ) {
    const section =
      document.getElementById(id);

    /*
     * We are already on the homepage.
     */
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      return;
    }

    /*
     * We are on another localized page.
     *
     * Go to the localized homepage and use
     * a hash so the browser can move to the
     * requested section after navigation.
     */
    const homePath =
      localizedPath(
        language,
        "/"
      );

    router.push(
      `${homePath}#${id}`
    );
  }

  function handleMenuClick(
    target: MenuTarget
  ) {
    if (target.type === "home") {
      goHome();
      return;
    }

    scrollToSection(
      target.id
    );
  }

  function handleLanguageChange(
    nextLanguage: SupportedLanguage
  ) {
    setLanguageOpen(false);

    if (
      nextLanguage === language
    ) {
      return;
    }

    changeLanguage(
      nextLanguage
    );
  }

  function goToComingSoon() {
    router.push(
      localizedPath(
        language,
        "/coming-soon"
      )
    );
  }

  return (
    <>
      {/* =====================================================
          DESKTOP NAVBAR
          ===================================================== */}

      <motion.nav
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          ease: [
            0.22,
            1,
            0.36,
            1,
          ],
        }}
        className="
          hidden
          lg:flex
          fixed
          top-5
          left-4
          right-4
          z-50
          mx-auto
          max-w-[1500px]
          min-h-[82px]
          items-center
          justify-between
          rounded-[28px]
          border
          border-white/15
          bg-[#050509]/20
          px-6
          shadow-[0_20px_60px_rgba(0,0,0,.35)]
          backdrop-blur-3xl
        "
      >
        {/* Glass gradient */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[28px]
            bg-gradient-to-r
            from-purple-500/10
            via-blue-500/10
            to-cyan-400/10
          "
        />

        {/* =================================================
            LOGO
            ================================================= */}

        <div
          className="
            relative
            z-10
            shrink-0
          "
        >
          <Logo />
        </div>

        {/* =================================================
            MENU
            ================================================= */}

        <div
          className="
            relative
            z-10
            hidden
            xl:flex
            items-center
            gap-7
          "
        >
          {current.menu.map(
            (
              item: string,
              index: number
            ) => {
              const target =
                menuTargets[index];

              if (!target) {
                return null;
              }

              return (
                <button
                  key={`${item}-${index}`}
                  type="button"
                  onClick={() =>
                    handleMenuClick(
                      target
                    )
                  }
                  className="
                    group
                    relative
                    text-[15px]
                    font-semibold
                    text-white/75
                    transition
                    duration-300
                    hover:text-white
                  "
                >
                  {item}

                  <span
                    className="
                      absolute
                      bottom-[-7px]
                      right-0
                      h-[2px]
                      w-0
                      bg-gradient-to-r
                      from-purple-400
                      to-cyan-400
                      transition-all
                      duration-300
                      group-hover:w-full
                    "
                  />
                </button>
              );
            }
          )}
        </div>

        {/* =================================================
            ACTIONS
            ================================================= */}

        <div
          className="
            relative
            z-10
            flex
            items-center
            gap-3
          "
        >
          {/* ===============================================
              LANGUAGE SELECTOR
              =============================================== */}

          <div
            className="relative"
            data-language-menu
          >
            <button
              type="button"
              onClick={() =>
                setLanguageOpen(
                  (previous) =>
                    !previous
                )
              }
              className="
                flex
                items-center
                gap-2
                rounded-full
                px-3
                py-2
                font-semibold
                text-white
                transition
                hover:bg-white/10
              "
            >
              <span
                aria-hidden="true"
              >
                🌍
              </span>

              <span className="hidden md:block">
                {
                  languages.find(
                    (item) =>
                      item.code ===
                      language
                  )?.name
                }
              </span>

              <ChevronDown
                size={15}
                className={`
                  transition-transform
                  duration-200
                  ${
                    languageOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />
            </button>

            {languageOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -10,
                  scale: 0.95,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.15,
                }}
                className="
                  absolute
                  right-0
                  top-12
                  z-[60]
                  w-56
                  max-h-[350px]
                  overflow-y-auto
                  rounded-2xl
                  border
                  border-white/20
                  bg-black/90
                  p-2
                  shadow-2xl
                  backdrop-blur-xl
                "
              >
                {languages.map(
                  (lang) => {
                    const isActive =
                      lang.code ===
                      language;

                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() =>
                          handleLanguageChange(
                            lang.code as SupportedLanguage
                          )
                        }
                        className={`
                          w-full
                          rounded-xl
                          px-4
                          py-2
                          text-left
                          transition
                          ${
                            isActive
                              ? "bg-cyan-400/10 text-cyan-300"
                              : "text-white/80 hover:bg-white/10 hover:text-white"
                          }
                        `}
                      >
                        {lang.name}
                      </button>
                    );
                  }
                )}
              </motion.div>
            )}
          </div>

          {/* ===============================================
              JOIN
              =============================================== */}

          <button
            type="button"
            onClick={
              goToComingSoon
            }
            className="
              hidden
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-white/5
              px-5
              py-3
              font-semibold
              text-white
              transition-all
              hover:scale-[1.03]
              hover:bg-white/15
              lg:flex
            "
          >
            <Gamepad2
              size={18}
            />

            {current.join}
          </button>

          {/* ===============================================
              CREATE
              =============================================== */}

          <button
            type="button"
            onClick={
              goToComingSoon
            }
            className="
              flex
              items-center
              gap-2
              rounded-full
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              px-5
              py-3
              font-extrabold
              text-white
              shadow-[0_0_40px_rgba(139,92,246,.5)]
              transition-all
              hover:scale-[1.05]
              hover:shadow-[0_0_70px_rgba(34,211,238,.6)]
            "
          >
            <Plus
              size={18}
            />

            {current.create}
          </button>
        </div>
      </motion.nav>

      {/* =====================================================
          MOBILE LANGUAGE BUTTON
          ===================================================== */}

      <div
        className="
          fixed
          right-4
          top-4
          z-50
          lg:hidden
        "
        data-language-menu
      >
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setLanguageOpen(
                (previous) =>
                  !previous
              )
            }
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-black/35
              text-lg
              backdrop-blur-xl
              transition
              hover:bg-black/50
            "
          >
            <span
              aria-hidden="true"
            >
              🌍
            </span>
          </button>

          {languageOpen && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: -5,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              transition={{
                duration: 0.15,
              }}
              className="
                absolute
                right-0
                top-12
                z-[60]
                w-52
                max-h-[350px]
                overflow-y-auto
                rounded-2xl
                border
                border-white/10
                bg-black/85
                p-2
                shadow-2xl
                backdrop-blur-xl
              "
            >
              {languages.map(
                (lang) => {
                  const isActive =
                    lang.code ===
                    language;

                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() =>
                        handleLanguageChange(
                          lang.code as SupportedLanguage
                        )
                      }
                      className={`
                        w-full
                        rounded-xl
                        px-4
                        py-2
                        text-left
                        transition
                        ${
                          isActive
                            ? "bg-cyan-400/10 text-cyan-300"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        }
                      `}
                    >
                      {lang.name}
                    </button>
                  );
                }
              )}
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}

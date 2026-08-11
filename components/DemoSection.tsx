"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import QRCode from "react-qr-code";
import {
  Smartphone,
  Zap,
  Gamepad2,
  ExternalLink,
} from "lucide-react";

import { translations } from "@/lib/translations";
import { useLanguage } from "./LanguageProvider";
import { localizedPath } from "@/lib/i18n";

export default function DemoSection() {
  const { language } = useLanguage();

  const t =
    translations[language] ??
    translations.en;

  const current = t.demo;
  const router = useRouter();

  const demoPath =
    localizedPath(language, "/demo");

  const comingSoonPath =
    localizedPath(language, "/coming-soon");

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://megaclick-quiz.vercel.app";

  const localizedDemoUrl =
    `${siteUrl}${demoPath}`;

  const benefits = [
    {
      icon: Zap,
      title: current.benefits[0],
      color: "text-yellow-400",
    },
    {
      icon: Smartphone,
      title: current.benefits[1],
      color: "text-cyan-300",
    },
    {
      icon: Gamepad2,
      title: current.benefits[2],
      color: "text-purple-300",
    },
  ];

  return (
    <section
      id="demo"
      className="
        relative
        overflow-hidden
        bg-[#050509]
        py-32
      "
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#050509] via-[#09090f] to-[#050509]" />

      <div
        className="
          absolute
          left-1/2
          top-0
          h-[700px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[180px]
        "
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl font-extrabold">
            {current.titlePart1}

            <span
              className="
                bg-gradient-to-r
                from-purple-400
                via-blue-400
                to-cyan-300
                bg-clip-text
                text-transparent
              "
            >
              {" "}
              {current.titleHighlight}
            </span>

            {" "}
            {current.titlePart2}
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-xl
              leading-9
              text-white/70
            "
          >
            {current.description}
          </p>
        </motion.div>

        <div
          className="
            grid
            items-center
            gap-16
            lg:grid-cols-2
          "
        >
          {/* VIDEO */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="relative"
          >
            <div
              className="
                absolute
                inset-0
                rounded-full
                bg-purple-500/20
                blur-[90px]
              "
            />

            <div
              className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                shadow-[0_30px_80px_rgba(0,0,0,.45)]
                backdrop-blur-xl
              "
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="aspect-video w-full object-cover"
              >
                <source
                  src="/videos/demo.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </motion.div>

          {/* DEMO CARD */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <div
              className="
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                p-8
                shadow-[0_30px_80px_rgba(0,0,0,.4)]
                backdrop-blur-xl
              "
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {current.liveTitle}
                </span>

                <span
                  className="
                    animate-pulse
                    rounded-full
                    bg-green-500/20
                    px-4
                    py-2
                    text-sm
                    font-bold
                    text-green-300
                  "
                >
                  ● LIVE
                </span>
              </div>

              <div className="mb-8 flex justify-center">
                <div className="rounded-2xl bg-white p-4">
                  <QRCode
                    value={localizedDemoUrl}
                    size={190}
                  />
                </div>
              </div>

              <a
                href={demoPath}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  via-blue-500
                  to-cyan-400
                  py-4
                  text-lg
                  font-bold
                  transition-all
                  hover:scale-105
                "
              >
                {current.joinButton}
              </a>

              <p className="mt-6 text-center text-white/60">
                {current.scanText}
              </p>

              <a
                href={demoPath}
                className="
                  mt-3
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-cyan-300
                  transition
                  hover:text-cyan-200
                "
              >
                {current.demoUrl.replace(
                  "https://",
                  ""
                )}

                <ExternalLink size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* BENEFITS */}
        <div
          className="
            mt-14
            grid
            gap-5
            md:grid-cols-3
          "
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-6
                  text-center
                  backdrop-blur-xl
                "
              >
                <Icon
                  size={34}
                  className={`${benefit.color} mx-auto mb-4`}
                />

                <h3 className="text-lg font-bold">
                  {benefit.title}
                </h3>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={() =>
              router.push(comingSoonPath)
            }
            className="
              rounded-full
              bg-gradient-to-r
              from-purple-500
              via-blue-500
              to-cyan-400
              px-10
              py-5
              text-xl
              font-extrabold
              shadow-[0_0_70px_rgba(139,92,246,.45)]
              transition-all
              hover:scale-105
            "
          >
            {current.cta}
          </button>
        </div>
      </div>
    </section>
  );
}

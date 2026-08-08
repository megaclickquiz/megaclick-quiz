"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { translations } from "@/lib/translations";
import { useLanguage } from "@/components/LanguageProvider";

import DemoEmail from "./DemoEmail";
import DemoSurvey from "./DemoSurvey";

export default function DemoPage() {
  const { language } = useLanguage();

  const current = translations[language].demo;

  const [surveyCompleted, setSurveyCompleted] =
    useState(false);

  const [emailSubmitted, setEmailSubmitted] =
    useState(false);

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-b
        from-slate-950
        via-slate-900
        to-black
        text-white
      "
    >

      {/* Background glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-[500px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-indigo-600/10
          blur-[120px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          h-[350px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/5
          blur-[100px]
        "
      />


      <div
        className="
          relative
          mx-auto
          max-w-5xl
          px-5
          py-14
          sm:px-6
          sm:py-20
          lg:py-24
        "
      >

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="text-center"
        >

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-indigo-400/20
              bg-indigo-500/10
              px-4
              py-2
              text-sm
              font-semibold
              text-indigo-300
              shadow-lg
              shadow-indigo-950/20
              backdrop-blur-xl
            "
          >
            <span>🎮</span>

            {current.badge}
          </span>


          <h1
            className="
              mx-auto
              mt-7
              max-w-4xl
              text-4xl
              font-black
              leading-[1.05]
              tracking-tight
              sm:text-5xl
              lg:text-6xl
            "
          >

            {current.title1}

            <br />

            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                via-blue-400
                to-purple-400
                bg-clip-text
                text-transparent
              "
            >
              {current.highlight}
            </span>

          </h1>


          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-base
              leading-7
              text-slate-400
              sm:text-lg
            "
          >
            {current.description}
          </p>

        </motion.div>


        {/* PROGRESS */}

        <div className="mx-auto mt-10 max-w-2xl">

          <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500">

            <span>
              {emailSubmitted
                ? "Complete"
                : surveyCompleted
                ? "Almost there"
                : "Step 1 of 2"}
            </span>

            <span>
              {emailSubmitted
                ? "100%"
                : surveyCompleted
                ? "75%"
                : "50%"}
            </span>

          </div>


          <div
            className="
              h-1.5
              overflow-hidden
              rounded-full
              bg-white/5
            "
          >

            <motion.div
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-purple-500
              "
              initial={{
                width: "0%",
              }}
              animate={{
                width: emailSubmitted
                  ? "100%"
                  : surveyCompleted
                  ? "75%"
                  : "50%",
              }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
            />

          </div>

        </div>


        {/* CONTENT */}

        <div className="mx-auto mt-8 max-w-3xl">

          <AnimatePresence mode="wait">

            {/* SURVEY */}

            {!surveyCompleted && !emailSubmitted && (

              <motion.div
                key="survey"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: 0.4,
                }}
              >

                <DemoSurvey
                  current={current}
                  onSuccess={() => {
                    setSurveyCompleted(true);
                  }}
                />

              </motion.div>

            )}


            {/* EMAIL */}

            {surveyCompleted && !emailSubmitted && (

              <motion.div
                key="email"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: 0.4,
                }}
              >

                <DemoEmail
                  current={current}
                  onSuccess={() => {
                    setEmailSubmitted(true);
                  }}
                />

              </motion.div>

            )}


            {/* FINAL */}

            {emailSubmitted && (

              <motion.div
                key="success"
                initial={{
                  opacity: 0,
                  scale: 0.96,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="
                  rounded-[2rem]
                  border
                  border-green-400/20
                  bg-white/[0.03]
                  p-8
                  text-center
                  shadow-2xl
                  shadow-black/20
                  backdrop-blur-2xl
                  sm:p-12
                "
              >

                {/* Icon */}

                <div
                  className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-green-400/20
                    bg-green-500/10
                    text-4xl
                    shadow-lg
                    shadow-green-950/20
                  "
                >
                  🎉
                </div>


                <h2
                  className="
                    mt-7
                    text-2xl
                    font-black
                    sm:text-3xl
                  "
                >
                  {current.finalTitle}
                </h2>


                <p
                  className="
                    mx-auto
                    mt-4
                    max-w-xl
                    text-base
                    leading-7
                    text-slate-400
                    sm:text-lg
                  "
                >
                  {current.finalText}
                </p>


                <div
                  className="
                    mx-auto
                    mt-8
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-cyan-400/20
                    bg-cyan-400/5
                    px-5
                    py-2.5
                    text-sm
                    font-semibold
                    text-cyan-300
                  "
                >
                  ⭐ Early Access
                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>


        {/* FOOTER NOTE */}

        {!emailSubmitted && (

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.8,
            }}
            className="
              mx-auto
              mt-8
              max-w-xl
              text-center
              text-xs
              leading-6
              text-slate-600
            "
          >
            Your feedback helps us build MegaClick around
            what people actually need.
          </motion.p>

        )}

      </div>

    </main>
  );
}
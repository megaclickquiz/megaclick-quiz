"use client";

import Logo from "@/components/Logo";
import { Sparkles } from "lucide-react";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
};

export default function ComingSoonHero({
  current,
}: Props) {

  return (

    <>

      <div className="flex justify-center">

        <Logo />

      </div>

      <div className="mt-6">

        <div
          className="
          inline-flex
          items-center
          gap-2
          rounded-full
          border
          border-cyan-400/20
          bg-cyan-400/10
          px-4
          py-2
          text-cyan-300
          text-sm
          font-semibold
          "
        >

          <Sparkles size={16} />

          {current.badge}

        </div>

        <h1
          className="
          mt-6
          text-4xl
          md:text-6xl
          font-black
          leading-tight
          "
        >

          {current.title1}

          <br />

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

            {current.highlight}

          </span>

        </h1>

        <p
          className="
          mt-5
          max-w-xl
          mx-auto
          text-base
          md:text-lg
          leading-8
          text-white/75
          "
        >

          {current.description}

        </p>

      </div>

    </>

  );

}
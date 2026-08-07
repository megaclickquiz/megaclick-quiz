"use client";

import {
  Globe,
  Mail,
  BrainCircuit,
} from "lucide-react";

import type { ComingSoonTranslation } from "./types";

type Props = {
  current: ComingSoonTranslation;
};

export default function ComingSoonFeatures({
  current,
}: Props) {

  const icons = [
    BrainCircuit,
    Mail,
    Globe,
  ];

  const colors = [
    "text-cyan-300",
    "text-purple-300",
    "text-green-300",
  ];

  return (

    <div
      className="
      mt-8
      grid
      gap-4
      md:grid-cols-3
      "
    >

      {current.features.map((feature, index) => {

        const Icon =
          icons[index];

        return (

          <div

            key={feature.title}

            className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-5
            "

          >

            <Icon
              size={30}
              className={`${colors[index]} mx-auto mb-4`}
            />

            <h3
              className="
              font-bold
              text-lg
              "
            >

              {feature.title}

            </h3>

            <p
              className="
              mt-2
              text-sm
              leading-7
              text-white/65
              "
            >

              {feature.text}

            </p>

          </div>

        );

      })}

    </div>

  );

}
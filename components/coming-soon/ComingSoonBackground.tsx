"use client";

import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function ComingSoonBackground({
  children,
}: Props) {
  return (
    <section
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-[#050509]
      "
    >
      {/* VIDEO */}

      <video
        autoPlay
        muted
        loop
        playsInline
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        opacity-60
        "
      >
        <source
          src="/videos/coming-soon.mp4"
          type="video/mp4"
        />
      </video>

      {/* OVERLAYS */}

      <div className="absolute inset-0 bg-black/72" />

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-b
        from-[#050509]/20
        via-[#050509]/55
        to-[#050509]
        "
      />

      {/* GLOWS */}

      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[650px]
        h-[650px]
        rounded-full
        bg-purple-600/20
        blur-[180px]
        "
      />

      <div
        className="
        absolute
        bottom-0
        right-0
        w-[350px]
        h-[350px]
        rounded-full
        bg-cyan-500/15
        blur-[150px]
        "
      />

      <div
        className="
        absolute
        top-40
        left-0
        w-[250px]
        h-[250px]
        rounded-full
        bg-blue-500/10
        blur-[120px]
        "
      />

      <div
        className="
        relative
        z-20
        min-h-screen
        flex
        items-center
        justify-center
        px-5
        py-8
        "
      >
        {children}
      </div>
    </section>
  );
}
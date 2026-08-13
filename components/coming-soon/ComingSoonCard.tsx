"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
};

export default function ComingSoonCard({
  children,
}: Props) {

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 40,
        scale: .97,
      }}

      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}

      transition={{
        duration: .8,
      }}

      className="
      w-full
      max-w-2xl
      rounded-[34px]
      border
      border-white/10
      bg-white/5
      backdrop-blur-3xl
      shadow-[0_35px_120px_rgba(0,0,0,.55)]
      px-7
      py-8
      md:px-10
      md:py-9
      text-center
      "

    >

      {children}

    </motion.div>

  );

}
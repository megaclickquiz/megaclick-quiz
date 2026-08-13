"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Option = {
  value: string;
  label: string;
};

type Props = {
  value: string;
  options: Option[];
  placeholder: string;
  onChange: (value: string) => void;
};

export default function CustomSelect({
  value,
  options,
  placeholder,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  const selected = options.find(
    (option) => option.value === value
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
    >

      {/* Button */}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`
          flex
          w-full
          items-center
          justify-between
          rounded-2xl
          border
          px-4
          py-4
          text-left
          transition-all
          duration-200
          ${
            open
              ? "border-cyan-400/50 bg-white/[0.08] shadow-[0_0_25px_rgba(34,211,238,0.08)]"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
          }
        `}
      >

        <span
          className={
            selected
              ? "text-sm font-medium text-white"
              : "text-sm text-white/35"
          }
        >
          {selected?.label ?? placeholder}
        </span>

        <ChevronDown
          size={19}
          className={`
            shrink-0
            text-white/50
            transition-transform
            duration-200
            ${open ? "rotate-180 text-cyan-300" : ""}
          `}
        />

      </button>

      {/* Dropdown */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -5,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -5,
              scale: 0.98,
            }}
            transition={{
              duration: 0.15,
            }}
            className="
              absolute
              left-0
              right-0
              z-50
              mt-2
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-slate-900/95
              p-1
              shadow-2xl
              backdrop-blur-2xl
            "
          >

            <div className="max-h-64 overflow-y-auto">

              {options.map((option) => {
                const isSelected =
                  option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    className={`
                      flex
                      w-full
                      items-center
                      justify-between
                      rounded-xl
                      px-4
                      py-3
                      text-left
                      text-sm
                      transition
                      ${
                        isSelected
                          ? "bg-cyan-400/10 text-cyan-300"
                          : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                      }
                    `}
                  >

                    <span>
                      {option.label}
                    </span>

                    {isSelected && (
                      <Check
                        size={17}
                        className="text-cyan-300"
                      />
                    )}

                  </button>
                );
              })}

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
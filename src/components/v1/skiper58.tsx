"use client";

import { motion } from "framer-motion";
import React from "react";

import { cn } from "@/lib/utils";

export interface NavigationItem {
  name: string;
  href: string;
  index?: string;
}

const defaultNavigationItems: NavigationItem[] = [
  { name: "Home", href: "#", index: "01" },
  { name: "About", href: "#about", index: "02" },
  { name: "Projects", href: "#projects", index: "03" },
  { name: "Experience", href: "#experience", index: "04" },
  { name: "Contact", href: "#contact", index: "05" },
];

export const Skiper58 = ({
  items = defaultNavigationItems,
  onItemClick,
}: {
  items?: NavigationItem[];
  onItemClick?: (href: string) => void;
}) => {
  return (
    <ul className="flex flex-col items-center justify-center gap-6 md:gap-8 w-full py-4 select-none">
      {items.map((item, index) => (
        <li
          className="relative flex cursor-pointer items-center justify-center group"
          key={index}
          onClick={() => onItemClick?.(item.href)}
        >
          <div className="relative flex items-start gap-1">
            <TextRoll
              center
              className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter transition-all duration-300 text-[#ffffff] group-hover:text-cyan-400 group-hover:drop-shadow-[0_0_20px_rgba(202,118,58,0.4)]"
            >
              {item.name}
            </TextRoll>
            
            {item.index && (
              <span className="text-[10px] sm:text-xs md:text-sm font-mono text-cyan-400 font-bold select-none mt-0.5 sm:mt-1 opacity-80">
                {item.index}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

const STAGGER = 0.035;

const TextRoll: React.FC<{
  children: string;
  className?: string;
  center?: boolean;
}> = ({ children, className, center = false }) => {
  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      className={cn(
        "relative inline-flex items-center overflow-hidden leading-none",
        className
      )}
      style={{
        lineHeight: 1.0,
      }}
    >
      {children.split("").map((char, i) => {
        const delay = center
          ? STAGGER * Math.abs(i - (children.length - 1) / 2)
          : STAGGER * i;

        return (
          <span
            key={i}
            className="relative inline-block overflow-hidden"
            style={{
              height: "1em",
              verticalAlign: "top",
            }}
          >
            <motion.span
              variants={{
                initial: {
                  y: 0,
                },
                hovered: {
                  y: "-100%",
                },
              }}
              transition={{
                ease: [0.76, 0, 0.24, 1], // Ultra-premium easeInOutQuart for silky smooth motion
                duration: 0.5,
                delay,
              }}
              className="block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
            <motion.span
              variants={{
                initial: {
                  y: "100%",
                },
                hovered: {
                  y: 0,
                },
              }}
              transition={{
                ease: [0.76, 0, 0.24, 1],
                duration: 0.5,
                delay,
              }}
              className="absolute inset-0 block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
};

export { TextRoll };

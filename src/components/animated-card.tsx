"use client";

import { motion, type Variants } from "motion/react";
import { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  id: string;
  index: number;
}

const variants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function AnimatedCard({
  children,
  id,
  index,
}: AnimatedCardProps) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="show"
      variants={variants}
      id={`summary-card-${id}`}
      className="flex items-start justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-xs transition-shadow duration-300 hover:shadow-md"
    >
      {children}
    </motion.div>
  );
}
"use client"

import { motion } from "framer-motion"

interface AnimatedMenuIconProps {
  open: boolean
}

const ORIGINAL_WIDTH = 24 // w-6 em px
const BOTTOM_WIDTH = ORIGINAL_WIDTH * 0.66 // 15.84px
const MIDDLE_WIDTH = BOTTOM_WIDTH - 4 // 11.84px
const TOP_WIDTH = BOTTOM_WIDTH - 8 // 7.84px

export function AnimatedMenuIcon({ open }: AnimatedMenuIconProps) {
  return (
    <div className="relative w-6 h-6">
      <motion.span
        className="absolute left-0 h-1 bg-white rounded-full"
        style={{ top: "20%", translateY: "-50%" }}
        animate={{ width: open ? TOP_WIDTH : ORIGINAL_WIDTH }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute left-0 h-1 bg-white rounded-full"
        style={{ top: "50%", translateY: "-50%" }}
        animate={{ width: open ? MIDDLE_WIDTH : ORIGINAL_WIDTH }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute left-0 h-1 bg-white rounded-full"
        style={{ top: "80%", translateY: "-50%" }}
        animate={{ width: open ? BOTTOM_WIDTH : ORIGINAL_WIDTH }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />

    </div>
  )
}

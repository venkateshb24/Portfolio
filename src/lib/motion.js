export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

export const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

export const viewport = { once: true, amount: 0.24 }

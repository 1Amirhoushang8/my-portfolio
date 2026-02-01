import { motion } from "framer-motion";

interface FloatingCircleProps {
    size: number;
    x: string;
    y: string;
    duration: number;
}

export default function FloatingCircle({
                                           size,
                                           x,
                                           y,
                                           duration,
                                       }: FloatingCircleProps) {
    return (
        <motion.div
            animate={{
                y: [0, -40, 0],
                x: [0, 20, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            style={{
                position: "absolute",
                top: y,
                left: x,
                width: size,
                height: size,
                borderRadius: "50%",


                background: `
    radial-gradient(
      circle at 30% 30%,
      rgba(168, 200, 180, 0.45),
      rgba(15, 42, 28, 0.35) 40%,
      rgba(15, 42, 28, 0.15) 60%,
      transparent 75%
    )
  `,

                boxShadow: `
    0 0 30px rgba(15, 42, 28, 0.45),
    0 0 80px rgba(15, 42, 28, 0.25),
    inset 0 0 30px rgba(255, 255, 255, 0.08)
  `,

                filter: "blur(0.6px)",
                opacity: 0.85,
            }}

        />
    );
}

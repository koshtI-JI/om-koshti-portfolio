import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export function AnimatedText({ text, className, once = true }: { text: string; className?: string, once?: boolean }) {
  const words = text.split(" ");
  
  const container: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const child: any = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      className={cn("flex flex-wrap", className)}
    >
      {words.map((word, index) => (
        <motion.span variants={child} style={{ marginRight: "0.25em" }} key={index} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

import { Link } from "@tanstack/react-router";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.28, delay: delay * 0.6, ease: "linear" }}
    >
      {children}
    </Comp>
  );
}

const MotionLink = motion.create(Link);

export function MagneticLink({
  children,
  className,
  href,
  to,
  onClick,
  type,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  to?: "/" | "/projects" | "/books" | "/music" | "/profiles" | "/blog" | "/contact";
  onClick?: () => void;
  type?: "submit";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const handleMove = (event: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 6);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 4);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    className: cn(
      "font-mono inline-flex items-center justify-center gap-2 rounded-none px-6 py-3 text-xs tracking-[0.18em] uppercase transition-colors",
      className,
    ),
    style: { x, y },
    onMouseMove: handleMove,
    onMouseLeave: reset,
  };

  if (to) {
    return (
      <MotionLink to={to} {...shared}>
        {children}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...shared}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type ?? "button"}
      onClick={onClick}
      {...shared}
    >
      {children}
    </motion.button>
  );
}

export function Counter({
  value,
  suffix,
}: {
  value: number;
  suffix?: string | undefined;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 60;
    const tick = () => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / total, 3);
      setDisplay(Math.round(value * progress));
      if (frame < total) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix ?? ""}
    </span>
  );
}

/** Floating particle field, purely decorative. */
export function Particles({ count = 26 }: { count?: number }) {
  const [dots, setDots] = useState<
    { left: number; top: number; size: number; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    setDots(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2,
        duration: 9 + Math.random() * 14,
        delay: Math.random() * 6,
      })),
    );
  }, [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((dot, i) => (
        <motion.span
          key={i}
          className="absolute bg-primary/45"
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ opacity: [0, 0.85, 0] }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

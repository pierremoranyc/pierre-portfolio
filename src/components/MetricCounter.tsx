import { useEffect, useRef, useState } from "react";
import type { HeroMetric } from "../data/portfolio";

type MetricCounterProps = {
  metric: HeroMetric;
};

export function MetricCounter({ metric }: MetricCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplayValue(metric.value);
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
    }

    let frame = 0;
    let animationFrame = 0;

    const animate = () => {
      frame += 1;
      const progress = Math.min(frame / 64, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(metric.value * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animationFrame = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [metric.value]);

  return (
    <div ref={ref}>
      <p className="text-sm font-semibold text-white">
        {metric.prefix}
        {displayValue}
        {metric.suffix}
      </p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-slate-500">
        {metric.label}
      </p>
    </div>
  );
}

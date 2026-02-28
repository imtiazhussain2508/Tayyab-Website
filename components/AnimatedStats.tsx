import React, { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

const AnimatedCounter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
};

interface StatsProps {
  stats: Array<{
    label: string;
    value: number;
    suffix?: string;
    prefix?: string;
  }>;
}

const AnimatedStats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-10">
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col items-center">
          <span className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black tracking-tighter text-slate-100">
            <AnimatedCounter 
              end={stat.value} 
              suffix={stat.suffix || ''} 
              prefix={stat.prefix || ''}
            />
          </span>
          <span className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs uppercase tracking-widest font-black text-sky-500 mt-1 text-center">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AnimatedStats;

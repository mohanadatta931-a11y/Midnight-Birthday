import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LifeLedgerProps {
  birthDate: string;
}

function toAr(value: number): string {
  return value.toLocaleString('ar-EG', { useGrouping: false });
}

export function LifeLedger({ birthDate }: LifeLedgerProps) {
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const bornMs = new Date(`${birthDate}T00:00:00`).getTime();
    const update = () => {
      const total = Math.max(0, Math.floor((Date.now() - bornMs) / 1000));
      setElapsed({
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [birthDate]);

  const units = [
    { label: 'يوم', value: elapsed.days },
    { label: 'ساعة', value: elapsed.hours },
    { label: 'دقيقة', value: elapsed.minutes },
    { label: 'ثانية', value: elapsed.seconds },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="relative max-w-md mx-auto px-5 py-12 text-center"
    >
      <span className="text-xs text-[#F2B880] block mb-1.5">بالأرقام</span>
      <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F7EAE1] mb-6">
        الدنيا بقالها قد إيه منوّرة بيكي
      </h2>

      <div className="grid grid-cols-4 gap-2">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-2xl border border-[#F7EAE1]/10 bg-[#251119]/75 py-4 px-1"
          >
            <span className="block font-display text-xl sm:text-2xl font-semibold text-[#F7D0A4] tabular-nums">
              {toAr(u.value)}
            </span>
            <span className="text-[11px] text-[#C2A4AE] mt-1 block">{u.label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

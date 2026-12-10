'use client';

import { BikramSambat, type Lang, locale, MAX_BS_YEAR, MIN_BS_YEAR } from 'adbsjs';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/components/ui/combobox';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface YearItem {
  value: string;
  label: string;
}

export function BsCalendarDemo() {
  const today = useMemo(() => {
    try {
      return BikramSambat.now();
    } catch {
      return new BikramSambat(2083, 8, 21);
    }
  }, []);

  const years = useMemo(
    () => Array.from({ length: MAX_BS_YEAR - MIN_BS_YEAR + 1 }, (_, i) => MAX_BS_YEAR - i),
    []
  );

  const [lang, setLang] = useState<Lang>('en');
  const [year, setYear] = useState<number>(today.getYear());
  const [month, setMonth] = useState<number>(today.getMonth());

  const weekdays = lang === 'np' ? locale.NP_DAYS.SHORT : locale.EN_DAYS.SHORT;
  const monthNames = lang === 'np' ? locale.NP_MONTHS.FULL : locale.EN_MONTHS.FULL;

  const langItems = useMemo(
    () => [
      { value: 'en', label: 'EN' },
      { value: 'np', label: 'NP' },
    ],
    []
  );

  const yearItems = useMemo<YearItem[]>(
    () =>
      years.map((y) => ({
        value: String(y),
        label: lang === 'np' ? locale.toNepaliDigits(y) : String(y),
      })),
    [years, lang]
  );

  const selectedYearItem = useMemo(
    () => yearItems.find((item) => item.value === String(year)) ?? null,
    [yearItems, year]
  );

  const monthItems = useMemo(
    () =>
      monthNames.map((name, idx) => ({
        value: String(idx + 1),
        label: `${idx + 1}. ${name}`,
      })),
    [monthNames]
  );

  const cells = useMemo(() => {
    const firstDay = new BikramSambat(year, month, 1);
    const startWeekday = firstDay.getDayOfWeek();
    const daysInMonth = firstDay.getDaysInMonth();

    const leading = Array.from({ length: startWeekday }, () => null);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const bs = new BikramSambat(year, month, day);
      const ad = bs.toAD();
      const isToday =
        year === today.getYear() && month === today.getMonth() && day === today.getDay();
      return {
        day,
        label: lang === 'np' ? locale.toNepaliDigits(day) : String(day),
        adLabel: ad.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        isToday,
      };
    });

    return [...leading, ...days];
  }, [year, month, lang, today]);

  const canPrev = month > 1 || year > MIN_BS_YEAR;
  const canNext = month < 12 || year < MAX_BS_YEAR;

  const handlePrevMonth = () => {
    if (month > 1) {
      setMonth(month - 1);
    } else if (year > MIN_BS_YEAR) {
      setYear(year - 1);
      setMonth(12);
    }
  };

  const handleNextMonth = () => {
    if (month < 12) {
      setMonth(month + 1);
    } else if (year < MAX_BS_YEAR) {
      setYear(year + 1);
      setMonth(1);
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Select
          items={langItems}
          value={lang}
          onValueChange={(value) => {
            if (value === 'en' || value === 'np') setLang(value);
          }}
        >
          <SelectTrigger size="sm" className="w-20 min-w-0 font-mono text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {langItems.map((item) => (
              <SelectItem key={item.value} value={item.value} className="font-mono text-xs">
                {item.label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>

        <div className="flex flex-wrap items-center gap-2">
          <Combobox
            items={yearItems}
            value={selectedYearItem}
            onValueChange={(item) => {
              if (item) setYear(Number(item.value));
            }}
          >
            <ComboboxInput size="sm" className="w-24 font-mono text-xs" aria-label="Select year" />
            <ComboboxPopup>
              <ComboboxEmpty className="font-mono text-xs">No year found.</ComboboxEmpty>
              <ComboboxList>
                {(item: YearItem) => (
                  <ComboboxItem key={item.value} value={item} className="font-mono text-xs">
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxPopup>
          </Combobox>

          <Select
            items={monthItems}
            value={String(month)}
            onValueChange={(value) => {
              if (value) setMonth(Number(value));
            }}
          >
            <SelectTrigger size="sm" className="w-36 min-w-0 font-mono text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {monthItems.map((item) => (
                <SelectItem key={item.value} value={item.value} className="font-mono text-xs">
                  {item.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={handlePrevMonth}
              disabled={!canPrev}
              aria-label="Previous month"
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={handleNextMonth}
              disabled={!canNext}
              aria-label="Next month"
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      <div className="border border-dashed border-border">
        <div className="flex items-center justify-between border-b border-dashed border-border bg-muted/20 px-4 py-2.5">
          <span className="text-sm font-medium text-foreground">
            {monthNames[month - 1]} {lang === 'np' ? locale.toNepaliDigits(year) : year}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {MIN_BS_YEAR}-{MAX_BS_YEAR} BS
          </span>
        </div>

        <div className="grid grid-cols-7 border-b border-dashed border-border bg-muted/10">
          {weekdays.map((day) => (
            <div
              key={day}
              className="border-r border-dashed border-border px-2 py-2 text-center font-mono text-[11px] font-medium text-muted-foreground last:border-r-0"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {cells.map((cell, idx) =>
            cell ? (
              <div
                key={cell.day}
                className={cn(
                  'flex min-h-14 flex-col justify-between border-r border-b border-dashed border-border p-2 nth-[7n]:border-r-0',
                  cell.isToday ? 'bg-foreground text-background' : 'bg-background'
                )}
              >
                <span className="font-mono text-sm font-medium leading-none">{cell.label}</span>
                <span
                  className={cn(
                    'self-end font-mono text-[10px] leading-none',
                    cell.isToday ? 'text-background/75' : 'text-muted-foreground'
                  )}
                >
                  {cell.adLabel}
                </span>
              </div>
            ) : (
              <div
                key={`empty-${
                  // biome-ignore lint/suspicious/noArrayIndexKey: static leading calendar padding
                  idx
                }`}
                className="min-h-14 border-r border-b border-dashed border-border bg-muted/10 nth-[7n]:border-r-0"
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

'use client';

import { adToBs, BikramSambat, bsToAd, isValidBsDate, locale } from 'adbsjs';
import { ArrowLeftRight, ArrowRight, CalendarIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsList, TabsTab } from '@/components/ui/tabs';

type Mode = 'ad-to-bs' | 'bs-to-ad';

function formatAdIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseAdInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

const MIN_AD_DATE = new Date(1913, 3, 13);
const MAX_AD_DATE = new Date(2028, 3, 12);

export function Converter() {
  const [mode, setMode] = useState<Mode>('ad-to-bs');
  const [adInput, setAdInput] = useState<string>(() => formatAdIso(new Date()));
  const [calendarOpen, setCalendarOpen] = useState(false);

  const initialBs = useMemo(() => {
    try {
      return adToBs(new Date());
    } catch {
      return { year: 2080, month: 8, day: 15, isValid: true };
    }
  }, []);

  const [bsYear, setBsYear] = useState<number>(initialBs.year);
  const [bsMonth, setBsMonth] = useState<number>(initialBs.month);
  const [bsDay, setBsDay] = useState<number>(initialBs.day);

  const parsedAdDate = useMemo(() => parseAdInput(adInput), [adInput]);

  const adToBsResult = useMemo(() => {
    if (!parsedAdDate) {
      return { error: 'Enter a valid AD date (YYYY-MM-DD).' };
    }
    try {
      const bs = adToBs(parsedAdDate);
      const instance = new BikramSambat(bs.year, bs.month, bs.day);
      return {
        primary: instance.format('YYYY-MM-DD'),
        enFull: instance.format('MMMM D, YYYY', 'en'),
        npFull: instance.format('MMMM D, YYYY', 'np'),
        weekday: `${instance.getDayName('en')} (${instance.getDayName('np')})`,
        meta: `${instance.getDaysInMonth()}d month${instance.isLeapYear() ? ', Leap BS' : ''}`,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Outside supported range (1970-2084 BS).',
      };
    }
  }, [parsedAdDate]);

  const bsToAdResult = useMemo(() => {
    if (!isValidBsDate(bsYear, bsMonth, bsDay)) {
      return { error: 'Invalid BS date. Supported range: 1970-2084 BS.' };
    }
    try {
      const ad = bsToAd({ year: bsYear, month: bsMonth, day: bsDay });
      const instance = new BikramSambat(bsYear, bsMonth, bsDay);
      return {
        primary: formatAdIso(ad),
        enFull: ad.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        npFull: instance.format('MMMM D, YYYY', 'np'),
        weekday: `${instance.getDayName('en')} (${instance.getDayName('np')})`,
        meta: `${instance.getDaysInMonth()}d BS month${instance.isLeapYear() ? ', Leap BS' : ''}`,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Unable to convert BS date.',
      };
    }
  }, [bsYear, bsMonth, bsDay]);

  const activeResult = mode === 'ad-to-bs' ? adToBsResult : bsToAdResult;

  const handleSwap = () => {
    if (mode === 'ad-to-bs' && 'primary' in adToBsResult && adToBsResult.primary) {
      const [y, m, d] = adToBsResult.primary.split('-').map(Number);
      if (y && m && d) {
        setBsYear(y);
        setBsMonth(m);
        setBsDay(d);
      }
      setMode('bs-to-ad');
    } else if (mode === 'bs-to-ad' && 'primary' in bsToAdResult && bsToAdResult.primary) {
      setAdInput(bsToAdResult.primary);
      setMode('ad-to-bs');
    } else {
      setMode(mode === 'ad-to-bs' ? 'bs-to-ad' : 'ad-to-bs');
    }
  };

  const monthItems = useMemo(
    () =>
      locale.EN_MONTHS.FULL.map((name, idx) => ({
        value: String(idx + 1),
        label: `${idx + 1}. ${name}`,
      })),
    []
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={mode} onValueChange={(value) => setMode(value as Mode)}>
          <TabsList size="sm">
            <TabsTab value="ad-to-bs" className="gap-1.5 font-mono text-xs">
              <span>AD</span>
              <ArrowRight className="size-3" />
              <span>BS</span>
            </TabsTab>
            <TabsTab value="bs-to-ad" className="gap-1.5 font-mono text-xs">
              <span>BS</span>
              <ArrowRight className="size-3" />
              <span>AD</span>
            </TabsTab>
          </TabsList>
        </Tabs>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button variant="outline" size="xs" onClick={handleSwap} className="font-mono">
            <ArrowLeftRight />
            Swap
          </Button>
          {mode === 'ad-to-bs' ? (
            <>
              <Button
                variant="outline"
                size="xs"
                onClick={() => setAdInput(formatAdIso(new Date()))}
                className="font-mono"
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => setAdInput('1913-04-13')}
                className="font-mono"
              >
                1913-04-13
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="xs"
                onClick={() => {
                  setBsYear(initialBs.year);
                  setBsMonth(initialBs.month);
                  setBsDay(initialBs.day);
                }}
                className="font-mono"
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => {
                  setBsYear(1970);
                  setBsMonth(1);
                  setBsDay(1);
                }}
                className="font-mono"
              >
                1970-01-01
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid divide-y divide-dashed divide-border border border-dashed border-border md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              {mode === 'ad-to-bs' ? 'GREGORIAN (AD)' : 'BIKRAM SAMBAT (BS)'}
            </span>
            <Badge variant="outline" size="sm" className="font-mono">
              Input
            </Badge>
          </div>

          {mode === 'ad-to-bs' ? (
            <div className="space-y-2">
              <Label htmlFor="ad-date-input" className="font-mono text-xs text-muted-foreground">
                Select AD date
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  id="ad-date-input"
                  type="date"
                  value={adInput}
                  min="1913-04-13"
                  max="2028-04-12"
                  onChange={(e) => setAdInput(e.target.value)}
                  className="font-mono"
                />
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger
                    render={
                      <Button
                        variant="outline"
                        size="icon"
                        aria-label="Open calendar"
                        title="Pick date from calendar"
                      />
                    }
                  >
                    <CalendarIcon />
                  </PopoverTrigger>
                  <PopoverPopup align="end">
                    <Calendar
                      mode="single"
                      selected={parsedAdDate ?? undefined}
                      defaultMonth={parsedAdDate ?? new Date()}
                      captionLayout="dropdown"
                      startMonth={MIN_AD_DATE}
                      endMonth={MAX_AD_DATE}
                      disabled={{ before: MIN_AD_DATE, after: MAX_AD_DATE }}
                      onSelect={(date) => {
                        if (date) {
                          setAdInput(formatAdIso(date));
                          setCalendarOpen(false);
                        }
                      }}
                    />
                  </PopoverPopup>
                </Popover>
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                Range: 1913-04-13 to 2028-04-12
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="bs-year-input" className="font-mono text-xs text-muted-foreground">
                  Year
                </Label>
                <Input
                  id="bs-year-input"
                  type="number"
                  min={1970}
                  max={2084}
                  value={bsYear}
                  onChange={(e) => setBsYear(Number(e.target.value))}
                  className="font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bs-month-select" className="font-mono text-xs text-muted-foreground">
                  Month
                </Label>
                <Select
                  value={String(bsMonth)}
                  onValueChange={(value) => {
                    if (value) setBsMonth(Number(value));
                  }}
                >
                  <SelectTrigger id="bs-month-select" className="w-full min-w-0 font-mono text-xs">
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
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bs-day-input" className="font-mono text-xs text-muted-foreground">
                  Day
                </Label>
                <Input
                  id="bs-day-input"
                  type="number"
                  min={1}
                  max={32}
                  value={bsDay}
                  onChange={(e) => setBsDay(Number(e.target.value))}
                  className="font-mono"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between bg-muted/20 p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              {mode === 'ad-to-bs' ? 'BIKRAM SAMBAT (BS)' : 'GREGORIAN (AD)'}
            </span>
          </div>

          {'error' in activeResult ? (
            <p className="font-mono text-xs text-destructive">{activeResult.error}</p>
          ) : (
            <div className="space-y-2">
              <div className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {activeResult.primary}
              </div>
              <div className="text-sm text-foreground">
                {activeResult.enFull}
                <span className="text-muted-foreground"> / {activeResult.npFull}</span>
              </div>
              <div className="pt-1 font-mono text-xs text-muted-foreground">
                {activeResult.weekday} / {activeResult.meta}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

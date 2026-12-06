'use client';

import { adToBs, BikramSambat, bsToAd, isValidBsDate, locale } from 'adbsjs';
import { AlertCircle, ArrowLeftRight, Calendar, Check, CheckCircle2, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';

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

export function Playground() {
  const [mode, setMode] = useState<Mode>('ad-to-bs');
  const [adInput, setAdInput] = useState<string>(() => formatAdIso(new Date()));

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
  const [copied, setCopied] = useState(false);

  const adToBsResult = useMemo(() => {
    const parsed = parseAdInput(adInput);
    if (!parsed) {
      return { error: 'Please enter a valid Gregorian (AD) date in YYYY-MM-DD format.' };
    }
    try {
      const bs = adToBs(parsed);
      const instance = new BikramSambat(bs.year, bs.month, bs.day);
      return {
        bs,
        formatted: instance.format('YYYY-MM-DD'),
        enFull: instance.format('MMMM D, YYYY', 'en'),
        npFull: instance.format('MMMM D, YYYY', 'np'),
        dayEn: instance.getDayName('en'),
        dayNp: instance.getDayName('np'),
        daysInMonth: instance.getDaysInMonth(),
        isLeapYear: instance.isLeapYear(),
        code: `import { adToBs, BikramSambat } from 'adbsjs';\n\nconst ad = new Date(${parsed.getFullYear()}, ${parsed.getMonth()}, ${parsed.getDate()});\nconst bs = adToBs(ad);\n// ${JSON.stringify(bs)}\n\nconst formatted = BikramSambat.fromAD(ad).format('MMMM D, YYYY', 'en');\n// '${instance.format('MMMM D, YYYY', 'en')}'`,
      };
    } catch (err) {
      return {
        error:
          err instanceof Error ? err.message : 'Date is outside supported range (1970–2084 BS).',
      };
    }
  }, [adInput]);

  const bsToAdResult = useMemo(() => {
    if (!isValidBsDate(bsYear, bsMonth, bsDay)) {
      return {
        error: `Invalid BS date (${bsYear}-${String(bsMonth).padStart(2, '0')}-${String(bsDay).padStart(2, '0')}). Supported years: 1970–2084 BS.`,
      };
    }
    try {
      const ad = bsToAd({ year: bsYear, month: bsMonth, day: bsDay });
      const instance = new BikramSambat(bsYear, bsMonth, bsDay);
      const adIso = formatAdIso(ad);
      return {
        ad,
        adIso,
        adLocale: ad.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        enFull: instance.format('MMMM D, YYYY', 'en'),
        npFull: instance.format('MMMM D, YYYY', 'np'),
        dayEn: instance.getDayName('en'),
        dayNp: instance.getDayName('np'),
        daysInMonth: instance.getDaysInMonth(),
        isLeapYear: instance.isLeapYear(),
        code: `import { bsToAd, BikramSambat } from 'adbsjs';\n\nconst ad = bsToAd({ year: ${bsYear}, month: ${bsMonth}, day: ${bsDay} });\n// '${adIso}'\n\nconst bs = new BikramSambat(${bsYear}, ${bsMonth}, ${bsDay});\nbs.toAD(); // Date(${adIso})`,
      };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Unable to convert BS date.',
      };
    }
  }, [bsYear, bsMonth, bsDay]);

  const activeCode =
    mode === 'ad-to-bs'
      ? 'code' in adToBsResult
        ? adToBsResult.code
        : ''
      : 'code' in bsToAdResult
        ? bsToAdResult.code
        : '';

  const handleCopy = async () => {
    if (!activeCode) return;
    await navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const hasError = mode === 'ad-to-bs' ? 'error' in adToBsResult : 'error' in bsToAdResult;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <TabsList>
          <TabsTrigger active={mode === 'ad-to-bs'} onClick={() => setMode('ad-to-bs')}>
            <ArrowLeftRight className="h-3.5 w-3.5" />
            AD → BS
          </TabsTrigger>
          <TabsTrigger active={mode === 'bs-to-ad'} onClick={() => setMode('bs-to-ad')}>
            <ArrowLeftRight className="h-3.5 w-3.5" />
            BS → AD
          </TabsTrigger>
        </TabsList>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted-foreground">Presets:</span>
          {mode === 'ad-to-bs' ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAdInput(formatAdIso(new Date()))}
              >
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => setAdInput('1913-04-13')}>
                1913-04-13 (Epoch)
              </Button>
              <Button variant="outline" size="sm" onClick={() => setAdInput('2024-02-29')}>
                2024-02-29 (Leap)
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setBsYear(initialBs.year);
                  setBsMonth(initialBs.month);
                  setBsDay(initialBs.day);
                }}
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setBsYear(1970);
                  setBsMonth(1);
                  setBsDay(1);
                }}
              >
                1970-01-01
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setBsYear(2081);
                  setBsMonth(1);
                  setBsDay(1);
                }}
              >
                2081-01-01 (Leap BS)
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              {mode === 'ad-to-bs' ? 'Gregorian (AD) Input' : 'Bikram Sambat (BS) Input'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mode === 'ad-to-bs' ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ad-date-input">Select AD Date (1913-04-13 onward)</Label>
                  <Input
                    id="ad-date-input"
                    type="date"
                    value={adInput}
                    min="1913-04-13"
                    max="2028-04-12"
                    onChange={(e) => setAdInput(e.target.value)}
                    className="font-mono"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Uses <code className="font-mono text-foreground">adToBs(date)</code> with{' '}
                  <code className="font-mono text-foreground">Date.UTC</code> day math for DST-safe
                  conversion.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="bs-year-input">Year (1970–2084)</Label>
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
                  <Label htmlFor="bs-month-select">Month (1–12)</Label>
                  <Select
                    id="bs-month-select"
                    value={bsMonth}
                    onChange={(e) => setBsMonth(Number(e.target.value))}
                  >
                    {locale.EN_MONTHS.FULL.map((name, idx) => (
                      <option key={name} value={idx + 1}>
                        {idx + 1}. {name} ({locale.NP_MONTHS.FULL[idx]})
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bs-day-input">Day (1–32)</Label>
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">
              {mode === 'ad-to-bs' ? 'Bikram Sambat (BS) Output' : 'Gregorian (AD) Output'}
            </CardTitle>
            {hasError ? (
              <Badge variant="destructive">
                <AlertCircle className="h-3 w-3" />
                Invalid
              </Badge>
            ) : (
              <Badge variant="secondary">
                <CheckCircle2 className="h-3 w-3" />
                Valid
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            {mode === 'ad-to-bs' ? (
              'error' in adToBsResult ? (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                  {adToBsResult.error}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <div className="font-mono text-3xl font-bold tracking-tight text-foreground">
                      {adToBsResult.formatted}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {adToBsResult.enFull} · {adToBsResult.npFull}
                    </div>
                  </div>
                  <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                    <div>
                      <dt className="text-muted-foreground">Weekday</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {adToBsResult.dayEn} ({adToBsResult.dayNp})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Month Length</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {adToBsResult.daysInMonth} days
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">BS Leap Year (366d)</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {adToBsResult.isLeapYear ? 'Yes' : 'No'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Components</dt>
                      <dd className="mt-0.5 font-mono text-foreground">
                        {adToBsResult.bs.year} / {adToBsResult.bs.month} / {adToBsResult.bs.day}
                      </dd>
                    </div>
                  </dl>
                </div>
              )
            ) : 'error' in bsToAdResult ? (
              <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
                {bsToAdResult.error}
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="font-mono text-3xl font-bold tracking-tight text-foreground">
                    {bsToAdResult.adIso}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{bsToAdResult.adLocale}</div>
                </div>
                <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                  <div>
                    <dt className="text-muted-foreground">BS Formatted</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {bsToAdResult.enFull} ({bsToAdResult.npFull})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Weekday (NP)</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {bsToAdResult.dayEn} ({bsToAdResult.dayNp})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">BS Month Length</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {bsToAdResult.daysInMonth} days
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">BS Leap Year (366d)</dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      {bsToAdResult.isLeapYear ? 'Yes' : 'No'}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {activeCode && (
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <span className="font-mono text-xs text-muted-foreground">Live TypeScript Snippet</span>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
          <pre className="overflow-x-auto bg-muted/40 p-4 font-mono text-xs leading-6 text-foreground">
            <code>{activeCode}</code>
          </pre>
        </Card>
      )}
    </div>
  );
}

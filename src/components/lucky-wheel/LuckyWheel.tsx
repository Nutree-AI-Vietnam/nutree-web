'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CODE_PENDING_MESSAGE,
  SPIN_MS,
  WHEEL_DEADLINE,
  angleAt,
  deviceFromUserAgent,
  pickSliceForTier,
  priceFor,
  readSpinCount,
  sliceAt,
  sourceFromSearch,
  stopAngle,
  tierForSpinNumber,
  wheelAppLink,
  writeSpinCount,
  type WheelDevice,
  type WheelSet,
  type WheelSource,
} from '@/lib/lucky-wheel';
import { burstConfetti } from './confetti';
import { createWheelSounds, type WheelSounds } from './sounds';
import styles from './LuckyWheel.module.css';

const FILLS = ['#fff6e3', '#d8342b', '#ffc53d', '#1f8a6d'];
/** How long the stopped wheel stays in view before the voucher covers its lower half. */
const REVEAL_MS = 900;

type Phase = 'idle' | 'spinning' | 'landed' | 'open';

interface LuckyWheelProps {
  set: WheelSet;
  logoSrc?: string;
  onEvent?: (name: string, properties: Record<string, string>) => void;
}

function slicePath(count: number): string {
  const half = Math.PI / count;
  const x = 176 * Math.sin(half);
  const y = -176 * Math.cos(half);
  return `M0 0L${-x} ${y}A176 176 0 0 1 ${x} ${y}Z`;
}

export function LuckyWheel({ set, logoSrc = '/logo-200.webp', onEvent }: LuckyWheelProps) {
  const { slices } = set;
  const count = slices.length;
  const sweep = 360 / count;

  const [phase, setPhase] = useState<Phase>('idle');
  const [won, setWon] = useState(0);
  const [device, setDevice] = useState<WheelDevice>('other');
  const [source, setSource] = useState<WheelSource>('web_vongquay');
  const [copied, setCopied] = useState(false);
  /** Completed spins for this browser (mirrors localStorage; ref stays fresh inside spin()). */
  const [spinsDone, setSpinsDone] = useState(0);
  const face = useRef<SVGGElement>(null);
  const pointer = useRef<SVGGElement>(null);
  const confetti = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const angle = useRef(sweep / 2);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sounds = useRef<WheelSounds | null>(null);
  const spinsDoneRef = useRef(0);

  const turn = useCallback((degrees: number) => {
    angle.current = degrees;
    face.current?.setAttribute('transform', `rotate(${degrees})`);
  }, []);

  useEffect(() => {
    setDevice(deviceFromUserAgent(navigator.userAgent));
    setSource(sourceFromSearch(window.location.search));
    const saved = readSpinCount(window.localStorage);
    spinsDoneRef.current = saved;
    setSpinsDone(saved);
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(frame.current);
      clearTimeout(timer.current);
      sounds.current?.close();
      sounds.current = null;
    };
  }, []);

  useEffect(() => {
    if (phase === 'open') heading.current?.focus({ preventScroll: true });
  }, [phase]);

  function land(index: number, spinNumber: number) {
    const slice = slices[index];
    const tier = tierForSpinNumber(spinNumber);
    setWon(index);
    setPhase('landed');
    sounds.current?.win();
    if (confetti.current) burstConfetti(confetti.current);
    onEvent?.('lucky_wheel_landed', {
      slice: slice.label,
      code: slice.voucher.code || 'pending',
      spin: String(spinNumber),
      tier,
    });
    spinsDoneRef.current = spinNumber;
    setSpinsDone(spinNumber);
    writeSpinCount(window.localStorage, spinNumber);
    timer.current = setTimeout(() => setPhase('open'), REVEAL_MS);
  }

  function spin() {
    if (phase !== 'idle') return;
    sounds.current ??= createWheelSounds();
    const spinNumber = spinsDoneRef.current + 1;
    const tier = tierForSpinNumber(spinNumber);
    const index = pickSliceForTier(slices, tier);
    const from = angle.current;
    const to = stopAngle(from, index, count, Math.random() * 2 - 1);
    setPhase('spinning');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      turn(to);
      land(index, spinNumber);
      return;
    }

    const start = performance.now();
    let slice = sliceAt(from, count);
    let kick = 0;
    const step = (now: number) => {
      const elapsed = now - start;
      turn(angleAt(from, to, elapsed));
      const under = sliceAt(angle.current, count);
      if (under !== slice) {
        slice = under;
        kick = 1;
        sounds.current?.tick();
      }
      kick *= 0.82;
      pointer.current?.setAttribute('transform', `rotate(${-20 * kick} 0 -204)`);
      if (elapsed < SPIN_MS) {
        frame.current = requestAnimationFrame(step);
        return;
      }
      pointer.current?.removeAttribute('transform');
      land(index, spinNumber);
    };
    frame.current = requestAnimationFrame(step);
  }

  async function copyCode(code: string, tier: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onEvent?.('lucky_wheel_code_copied', {
        code,
        spin: String(spinsDone),
        tier,
      });
    } catch {
      // The code is selectable text next to the button.
    }
  }

  function again() {
    setCopied(false);
    setPhase('idle');
  }

  const result = slices[won];
  const { price, note } = priceFor(result.voucher, device);
  const hasCode = Boolean(result.voucher.code);

  return (
    <div className={styles.stage}>
      <div className={styles.rays} aria-hidden="true" />
      <div className={styles.logo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={30} height={30} />
        Nutree
      </div>
      <h1 className={styles.title}>{set.title}</h1>
      {set.intro ? <p className={styles.intro}>{set.intro}</p> : null}

      <div className={styles.wheelBox}>
        <svg
          className={styles.wheel}
          viewBox="-206 -224 412 430"
          role="img"
          aria-label={`Vòng quay: ${slices.map((slice) => slice.label).join(', ')}`}
        >
          <defs>
            <clipPath id="wheel-photo">
              <circle cy={-118} r={43} />
            </clipPath>
          </defs>
          <circle cy={8} r={200} fill="#06211a" />
          <circle r={200} fill="#a31f18" />
          <circle r={184} fill="#ffc53d" />
          <g ref={face} transform={`rotate(${sweep / 2})`}>
            {slices.map((slice, index) => {
              return (
                <g key={slice.id} transform={`rotate(${index * sweep})`}>
                  <path d={slicePath(count)} fill={FILLS[index % FILLS.length]} />
                  <circle cy={-118} r={46} fill="#fff" />
                  <image
                    href={slice.image}
                    x={-43}
                    y={-161}
                    width={86}
                    height={86}
                    clipPath="url(#wheel-photo)"
                  />
                </g>
              );
            })}
          </g>
          {Array.from({ length: 24 }, (_, bulb) => (
            <circle
              key={bulb}
              cy={-192}
              r={4.5}
              fill={bulb % 2 ? '#ffc53d' : '#fff6e3'}
              transform={`rotate(${bulb * 15 + 7.5})`}
            />
          ))}
          <g className={styles.hub} onClick={spin}>
            <circle cy={3} r={48} fill="rgb(6 33 26 / 0.45)" />
            <circle r={46} fill="#ffc53d" />
            <circle r={39} fill="#0d3226" />
            <text y={7} textAnchor="middle" fill="#fff6e3">
              Quay
            </text>
          </g>
          <g ref={pointer}>
            <path d="M0 -158C-10 -176 -22 -186 -22 -202A22 22 0 0 1 22 -202C22 -186 10 -176 0 -158Z" fill="#fff" stroke="#0d3226" strokeWidth={4} />
            <circle cy={-202} r={8} fill="#d8342b" />
          </g>
        </svg>
      </div>

      <button type="button" className={styles.spin} onClick={spin} disabled={phase !== 'idle'}>
        {phase === 'spinning' ? 'Đang quay…' : 'Quay ngay'}
      </button>
      {set.odds ? <p className={styles.odds}>{set.odds}</p> : null}

      {phase === 'open' ? (
        <section className={styles.sheet} aria-labelledby="wheel-won">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.photo} src={result.image} alt="" width={124} height={124} />
          <h2 id="wheel-won" ref={heading} tabIndex={-1} className={styles.won}>
            {result.won}
          </h2>
          <p className={styles.after}>{set.afterWin}</p>
          <div className={styles.ticket}>
            <div className={styles.offer}>
              Nutree Premium cả năm
              <strong>{price}</strong>
              {note ? <span>{note}</span> : null}
            </div>
            {hasCode ? (
              <div className={styles.codeRow}>
                <span className={styles.code}>{result.voucher.code}</span>
                <button
                  type="button"
                  className={styles.copy}
                  onClick={() => copyCode(result.voucher.code, result.voucher.tier)}
                >
                  {copied ? 'Đã chép' : 'Chép mã'}
                </button>
              </div>
            ) : (
              <p className={styles.codePending}>{CODE_PENDING_MESSAGE}</p>
            )}
          </div>
          {hasCode ? (
            <a className={styles.open} href={wheelAppLink(result.voucher.code, source)} data-cta-placement="lucky_wheel">
              Mở app Nutree
            </a>
          ) : null}
          <p className={styles.how}>
            Chưa có app thì chép mã trước, cài xong tới màn chọn gói, bấm “Bạn có mã ưu đãi hoặc mã giới
            thiệu?” rồi dán vào.
          </p>
          <p className={styles.fine}>
            Dùng được đến {WHEEL_DEADLINE}, mỗi tài khoản một lần. Gói tự gia hạn mỗi năm theo giá
            này, hủy trong App Store hoặc Google Play.
          </p>
          <button type="button" className={styles.again} onClick={again}>
            Quay món khác
          </button>
        </section>
      ) : null}
      <canvas ref={confetti} className={styles.confetti} aria-hidden="true" />
    </div>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  SPIN_MS,
  WHEEL_DEADLINE,
  angleAt,
  pickSlice,
  sliceAt,
  stopAngle,
  wheelAppLink,
  type WheelSet,
} from '@/lib/lucky-wheel';
import { burstConfetti } from './confetti';
import { createWheelSounds, type WheelSounds } from './sounds';
import styles from './LuckyWheel.module.css';

const FILLS = ['#fff6e3', '#d8342b', '#ffc53d', '#1f8a6d'];
const INKS = ['#1c2b24', '#fff', '#3b1d00', '#fff'];
const STORAGE_KEY = 'nutree_vong_quay';
/** How long the stopped wheel stays in view before the voucher covers its lower half. */
const REVEAL_MS = 900;

type Phase = 'idle' | 'spinning' | 'landed' | 'open';

interface LuckyWheelProps {
  set: WheelSet;
  logoSrc?: string;
  onEvent?: (name: string, properties: Record<string, string>) => void;
}

function savedSlice(set: WheelSet): number {
  if (set.respin) return -1;
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    return set.slices.findIndex((slice) => slice.id === id);
  } catch {
    return -1;
  }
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
  const [copied, setCopied] = useState(false);
  const face = useRef<SVGGElement>(null);
  const pointer = useRef<SVGGElement>(null);
  const confetti = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const angle = useRef(sweep / 2);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sounds = useRef<WheelSounds | null>(null);

  const turn = useCallback((degrees: number) => {
    angle.current = degrees;
    face.current?.setAttribute('transform', `rotate(${degrees})`);
  }, []);

  useEffect(() => {
    const saved = savedSlice(set);
    if (saved >= 0) {
      turn(-saved * (360 / set.slices.length));
      setWon(saved);
      setPhase('open');
    }
    return () => {
      cancelAnimationFrame(frame.current);
      clearTimeout(timer.current);
      sounds.current?.close();
      sounds.current = null;
    };
  }, [set, turn]);

  useEffect(() => {
    if (phase === 'open') heading.current?.focus({ preventScroll: true });
  }, [phase]);

  function land(index: number) {
    const slice = slices[index];
    setWon(index);
    setPhase('landed');
    sounds.current?.win();
    if (confetti.current) burstConfetti(confetti.current);
    if (!set.respin) {
      try {
        localStorage.setItem(STORAGE_KEY, slice.id);
      } catch {
        // Private mode: the voucher still shows, it is only not remembered.
      }
    }
    onEvent?.('lucky_wheel_landed', { slice: slice.label, code: slice.voucher.code });
    timer.current = setTimeout(() => setPhase('open'), REVEAL_MS);
  }

  function spin() {
    if (phase !== 'idle') return;
    sounds.current ??= createWheelSounds();
    const index = pickSlice(count);
    const from = angle.current;
    const to = stopAngle(from, index, count, Math.random() * 2 - 1);
    setPhase('spinning');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      turn(to);
      land(index);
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
      land(index);
    };
    frame.current = requestAnimationFrame(step);
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      onEvent?.('lucky_wheel_code_copied', { code });
    } catch {
      // The code is selectable text next to the button.
    }
  }

  function again() {
    setCopied(false);
    setPhase('idle');
  }

  const result = slices[won];

  return (
    <div className={styles.stage}>
      <div className={styles.rays} aria-hidden="true" />
      <div className={styles.logo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={30} height={30} />
        Nutree
      </div>
      <h1 className={styles.title}>{set.title}</h1>
      <p className={styles.intro}>{set.intro}</p>

      <div className={styles.wheelBox}>
        <svg
          className={styles.wheel}
          viewBox="-206 -224 412 430"
          role="img"
          aria-label={`Vòng quay: ${slices.map((slice) => slice.label).join(', ')}`}
        >
          <defs>
            <clipPath id="wheel-photo">
              <circle cy={-104} r={37} />
            </clipPath>
          </defs>
          <circle cy={8} r={200} fill="#06211a" />
          <circle r={200} fill="#a31f18" />
          <circle r={184} fill="#ffc53d" />
          <g ref={face} transform={`rotate(${sweep / 2})`}>
            {slices.map((slice, index) => {
              const tone = index % FILLS.length;
              return (
                <g key={slice.id} transform={`rotate(${index * sweep})`}>
                  <path d={slicePath(count)} fill={FILLS[tone]} />
                  {slice.image ? (
                    <>
                      <text className={styles.dishName} y={-152} textAnchor="middle" fill={INKS[tone]}>
                        {slice.label}
                      </text>
                      <circle cy={-104} r={40} fill="#fff" />
                      <image
                        href={slice.image}
                        x={-37}
                        y={-141}
                        width={74}
                        height={74}
                        clipPath="url(#wheel-photo)"
                      />
                    </>
                  ) : (
                    <text className={styles.big} y={-118} textAnchor="middle" fill={INKS[tone]}>
                      {slice.label}
                    </text>
                  )}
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
      <p className={styles.odds}>{set.odds}</p>

      {phase === 'open' ? (
        <section className={styles.sheet} aria-labelledby="wheel-won">
          {result.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.photo} src={result.image} alt="" width={124} height={124} />
          ) : null}
          <h2 id="wheel-won" ref={heading} tabIndex={-1} className={styles.won}>
            {result.won}
          </h2>
          <p className={styles.after}>{set.afterWin}</p>
          <div className={styles.ticket}>
            <div className={styles.offer}>
              Nutree Premium cả năm
              <strong>{result.voucher.price}</strong>
            </div>
            <div className={styles.codeRow}>
              <span className={styles.code}>{result.voucher.code}</span>
              <button type="button" className={styles.copy} onClick={() => copyCode(result.voucher.code)}>
                {copied ? 'Đã chép' : 'Chép mã'}
              </button>
            </div>
          </div>
          <a className={styles.open} href={wheelAppLink(result.voucher.code)} data-cta-placement="lucky_wheel">
            Mở app Nutree
          </a>
          <p className={styles.how}>
            Chưa có app thì chép mã trước, cài xong tới màn chọn gói, bấm “Bạn có mã ưu đãi hoặc mã giới
            thiệu?” rồi dán vào.
          </p>
          <p className={styles.fine}>
            Dùng được đến {WHEEL_DEADLINE}, mỗi tài khoản một lần. Gói tự gia hạn {result.voucher.price} mỗi
            năm, hủy trong App Store hoặc Google Play.
          </p>
          {set.respin ? (
            <button type="button" className={styles.again} onClick={again}>
              Quay món khác
            </button>
          ) : null}
        </section>
      ) : null}
      <canvas ref={confetti} className={styles.confetti} aria-hidden="true" />
    </div>
  );
}

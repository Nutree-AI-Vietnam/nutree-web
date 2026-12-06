'use client';

import { useEffect, useRef, useState } from 'react';

const GIS_SRC = 'https://accounts.google.com/gsi/client';

interface GoogleCredentialResponse {
  credential?: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
    ux_mode?: 'popup' | 'redirect';
  }) => void;
  renderButton: (parent: HTMLElement, options: Record<string, string | number>) => void;
}

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleAccountsId } };
  }
}

let gisScript: Promise<void> | null = null;

function loadGoogleIdentityServices(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!gisScript) {
    gisScript = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = GIS_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => {
        gisScript = null;
        reject(new Error('Không tải được Google Sign-In.'));
      };
      document.head.appendChild(script);
    });
  }
  return gisScript;
}

interface Props {
  clientId: string;
  disabled?: boolean;
  onCredential: (googleIdToken: string) => void;
  onError: (message: string) => void;
}

/** Google's own button. The ID token it returns is traded for a Firebase session. */
export function GoogleSignInButton({ clientId, disabled = false, onCredential, onError }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onCredential, onError });
  const [isReady, setIsReady] = useState(false);
  callbacks.current = { onCredential, onError };

  useEffect(() => {
    let cancelled = false;
    setIsReady(false);
    loadGoogleIdentityServices()
      .then(() => {
        const accounts = window.google?.accounts?.id;
        if (cancelled || !accounts || !container.current) return;
        accounts.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          auto_select: false,
          cancel_on_tap_outside: true,
          callback: (response) => {
            if (response.credential) callbacks.current.onCredential(response.credential);
            else callbacks.current.onError('Google không trả về thông tin đăng nhập.');
          },
        });
        container.current.replaceChildren();
        accounts.renderButton(container.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width: container.current.clientWidth || 320,
        });
        setIsReady(true);
      })
      .catch((error: unknown) => {
        if (!cancelled) callbacks.current.onError(error instanceof Error ? error.message : String(error));
      });
    return () => {
      cancelled = true;
    };
  }, [clientId]);

  return (
    <div className="relative min-h-11" aria-busy={!isReady}>
      {!isReady && <div className="absolute inset-0 animate-pulse rounded-[4px] bg-[#E7E1D6]" />}
      <div
        ref={container}
        className={disabled ? 'pointer-events-none opacity-50' : undefined}
        aria-disabled={disabled}
      />
    </div>
  );
}

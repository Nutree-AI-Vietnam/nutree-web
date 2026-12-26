import { RootDocument } from '@/components/layout/RootDocument';
import { rootViewport, englishRootMetadata } from '@/lib/root-metadata';
import '../globals.css';

/**
 * Spanish pages that are not part of the shared [lang] family: the calorie scanner, the
 * editorial policy, About, the embed landing page, and the creator affiliate page. The stored
 * locale stays English, the same way the other /es pages do; the path sets the visible language
 * to Spanish.
 */
export const metadata = englishRootMetadata;
export const viewport = rootViewport;

export default function SpanishExtraLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang="es" initialLocale="en">
      {children}
    </RootDocument>
  );
}

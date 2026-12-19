import DOMPurify, { type WindowLike } from 'dompurify';

const ALLOWED_EMBED_HOSTS = new Set([
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
  'player.vimeo.com',
]);

let serverWindow: WindowLike | null = null;

export function registerQuillHtmlSanitizerWindow(windowRef: WindowLike): void {
  serverWindow = windowRef;
}

function canSanitizeWithWindow(
  windowRef: WindowLike | Window | null,
): windowRef is WindowLike {
  return !!windowRef && typeof (windowRef as { DOMParser?: unknown }).DOMParser === 'function';
}

function isAllowedEmbedUrl(src: string): boolean {
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && ALLOWED_EMBED_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

export function sanitizeQuillHtml(
  dirtyHtml: string,
  windowRef: WindowLike | Window | null,
): string {
  if (!dirtyHtml) {
    return '';
  }

  const purifyWindow = canSanitizeWithWindow(windowRef) ? windowRef : serverWindow;
  if (!canSanitizeWithWindow(purifyWindow)) {
    return '';
  }

  const purify = DOMPurify(purifyWindow);

  purify.addHook('uponSanitizeElement', (node, data) => {
    if (data.tagName !== 'iframe') {
      return;
    }

    const iframe = node as Element;
    const src = iframe.getAttribute('src') ?? '';
    if (!isAllowedEmbedUrl(src)) {
      iframe.remove();
    }
  });

  const cleanHtml = purify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
    ADD_TAGS: ['iframe'],
    ADD_ATTR: [
      'allow',
      'allowfullscreen',
      'frameborder',
      'scrolling',
      'target',
      'rel',
      'style',
      'class',
    ],
    FORBID_TAGS: ['script', 'object', 'embed', 'form'],
    FORBID_ATTR: ['srcdoc'],
  });

  purify.removeAllHooks();
  return cleanHtml;
}

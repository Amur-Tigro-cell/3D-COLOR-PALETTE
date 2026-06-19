import { useState, useCallback } from 'react';

export function useClipboard(timeout = 1500) {
  const [copied, setCopied] = useState(null);

  const copy = useCallback(async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), timeout);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(id);
      setTimeout(() => setCopied(null), timeout);
    }
  }, [timeout]);

  return { copy, copied };
}

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

interface CopyLinkButtonProps {
  label?: string;
  compact?: boolean;
}

export function CopyLinkButton({ label = 'Copy link', compact = false }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-secure contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#111114] font-mono text-zinc-200 transition-colors hover:border-[#26b65a]/45 hover:text-white ${
        compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#26b65a]" />
          <span>Copied link</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5 text-zinc-400" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

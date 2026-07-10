'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Linkedin, Link2, Check, Share2 } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { cn } from '@/lib/utils';

interface SocialShareProps {
  title?: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md';
}

export default function SocialShare({
  title = 'IZPE - Interactive Zero Point Energy | Quantum Vacuum Science',
  description = 'Explore the science of empty space, Casimir forces, and thermodynamics.',
  className,
  align = 'left',
  size = 'md',
}: SocialShareProps) {
  const { theme, isMounted } = useTheme();
  const [copied, setCopied] = React.useState(false);
  const [shareUrl, setShareUrl] = React.useState('https://izpe.com');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const timer = setTimeout(() => {
        setShareUrl(window.location.href);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const shareText = encodeURIComponent(`${title} — ${description}`);
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  const isSmall = size === 'sm';

  return (
    <div 
      className={cn(
        "flex flex-col gap-2.5 z-20",
        align === 'center' && "items-center text-center",
        align === 'right' && "items-end text-right",
        className
      )}
    >
      <div className="flex items-center gap-1.5 opacity-60 font-mono text-[10px] uppercase tracking-wider">
        <Share2 className="w-3 h-3" />
        <span>Share the Science</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Twitter / X Share Button */}
        <motion.a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on X (Twitter)"
          aria-label="Share on X (Twitter)"
          whileHover={{ y: -1.5, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "flex items-center gap-2 rounded-xl transition-all border font-semibold",
            isSmall ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs",
            theme === 'light'
              ? "bg-[#1A1F2C] hover:bg-black border-slate-300 text-white shadow-sm"
              : "bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.05] text-[#E8EAF0]"
          )}
        >
          {/* Elegant Custom X Logo SVG */}
          <svg viewBox="0 0 24 24" className={cn("fill-current", isSmall ? "w-3 h-3" : "w-3.5 h-3.5")} aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>Post</span>
        </motion.a>

        {/* LinkedIn Share Button */}
        <motion.a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Share on LinkedIn"
          aria-label="Share on LinkedIn"
          whileHover={{ y: -1.5, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "flex items-center gap-2 rounded-xl transition-all border font-semibold",
            isSmall ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs",
            theme === 'light'
              ? "bg-[#0077B5] hover:bg-[#005e93] border-[#0077B5]/20 text-white shadow-sm"
              : "bg-[#0077B5]/10 hover:bg-[#0077B5]/20 border-[#0077B5]/25 text-[#0077B5] dark:text-[#70b5f9]"
          )}
        >
          <Linkedin className={cn("stroke-[2.25]", isSmall ? "w-3 h-3" : "w-3.5 h-3.5")} />
          <span>Share</span>
        </motion.a>

        {/* Copy Link Button */}
        <motion.button
          onClick={handleCopy}
          title="Copy exact page URL to clipboard"
          aria-label="Copy exact page URL to clipboard"
          whileHover={{ y: -1.5 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          className={cn(
            "flex items-center gap-2 rounded-xl transition-all border font-semibold cursor-pointer",
            isSmall ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs",
            copied
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
              : theme === 'light'
                ? "bg-white hover:bg-slate-50 border-slate-300 text-slate-700 shadow-sm"
                : "bg-white/[0.02] hover:bg-white/[0.06] border-white/[0.04] text-[#E8EAF0]"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Copied!</span>
              </motion.span>
            ) : (
              <motion.span
                key="link"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Link</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}

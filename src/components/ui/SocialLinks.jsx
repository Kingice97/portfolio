import React from 'react';
import { Github, Twitter, Facebook, Instagram, Youtube, Mail, MessageCircle, Music2, AtSign } from 'lucide-react';

// Only verified profiles are listed. No LinkedIn: the account is suspended.
export const socials = [
  { label: 'GitHub', href: 'https://github.com/Kingice97', Icon: Github },
  { label: 'X', href: 'https://x.com/IcekidOlubiyi', Icon: Twitter },
  { label: 'TikTok', href: 'https://www.tiktok.com/@kingicesnr', Icon: Music2 },
  { label: 'Threads', href: 'https://www.threads.com/@kingice_snr', Icon: AtSign },
  { label: 'Instagram', href: 'https://www.instagram.com/kingice_snr', Icon: Instagram },
  { label: 'YouTube', href: 'https://youtube.com/@kingicesnr', Icon: Youtube },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61579363273865', Icon: Facebook },
  { label: 'WhatsApp', href: 'https://wa.me/2348145659286', Icon: MessageCircle },
  { label: 'Email', href: 'mailto:olubiyiisaacanu@gmail.com', Icon: Mail },
];

const keySocials = ['GitHub', 'X', 'Instagram', 'YouTube', 'WhatsApp'];

export default function SocialLinks({ dark = false, labelled = false, compact = false }) {
  const shown = compact ? socials.filter((s) => keySocials.includes(s.label)) : socials;
  return (
    <ul className={compact ? "flex flex-nowrap items-center justify-between gap-1" : "grid grid-cols-3 gap-2"} aria-label="Social profiles">
      {shown.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={`${label}, Olubiyi Isaac Anu`}
            className={`inline-flex items-center gap-2 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${compact ? 'px-2 py-2' : 'w-full justify-center px-2 py-2.5'} ${
              dark
                ? 'border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink'
                : 'border-line text-muted hover:border-accent hover:text-accent'
            }`}
          >
            <Icon size={15} aria-hidden />
            {labelled && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}

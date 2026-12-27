"use client";

import { useEffect, useState } from "react";
import { social } from "@/lib/data";

export default function SocialMarquee() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = mounted ? [...social, ...social] : social;

  return (
    <div className="mq overflow-hidden whitespace-nowrap border-y border-line py-[18px]" aria-label="Social profiles">
      <nav className="mq-track" aria-label="Social profile links">
        {items.map((item, index) => {
          const duplicate = index >= social.length;
          return (
            <a
              key={`${item.label}-${index}`}
              className="mq-link"
              href={item.href}
              target="_blank"
              rel="me noopener noreferrer"
              aria-hidden={duplicate || undefined}
              tabIndex={duplicate ? -1 : undefined}
            >
              {[...item.label].map((character, characterIndex) => (
                <span key={characterIndex}>{character}</span>
              ))}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

"use client";

/* -----------------------------------------------------------------------------
 * Share links for an article.
 *
 * The template's Social2 pointed every icon at the network's home page, so
 * "share" opened facebook.com. These are real intent URLs built from the
 * article's own canonical address.
 *
 * The URL is read from `window.location` in an effect rather than composed on
 * the server. The page is statically rendered, and the canonical origin differs
 * between the preview deploy and the live domain — building the link from
 * whatever address the reader is actually on is the only version that is right
 * in both places. Until the effect runs the buttons are inert rather than
 * wrong.
 * -------------------------------------------------------------------------- */

import { useEffect, useState } from "react";

const ArticleShare = ({ title = "" }) => {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    setUrl(window.location.href.split("#")[0]);
    setCopied(false);
    setCopyError(false);
  }, [title]);

  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);

  const links = [
    { label: "Share on X", icon: "icon-twitter", href: `https://twitter.com/intent/tweet?url=${encoded}&text=${text}` },
    { label: "Share on Facebook", icon: "icon-facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
    { label: "Share on LinkedIn", icon: "icon-linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div className="articleShare">
      <h2 className="articleRail__label">Share</h2>
      <div className="articleShare__row">
        {links.map((link) => (
          <a
            key={link.label}
            href={url ? link.href : undefined}
            target="_blank"
            rel="noopener"
            className="articleShare__button"
            aria-label={link.label}
            aria-disabled={!url}
          >
            <i className={link.icon} />
          </a>
        ))}

        <button
          type="button"
          className="articleShare__button"
          onClick={copy}
          disabled={!url}
          aria-label="Copy link to this article"
        >
          <i className={copied ? "icon-check" : "icon-share"} />
        </button>
      </div>
      {/* Announced when it changes, so the confirmation is not visual only. */}
      <span className="articleShare__status" role="status">
        {copied ? "Link copied" : copyError ? "Copy unavailable. Copy the address from your browser or use a share link." : ""}
      </span>
    </div>
  );
};

export default ArticleShare;

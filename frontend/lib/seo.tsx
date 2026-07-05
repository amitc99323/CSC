import React from "react";

type Props = {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  children?: React.ReactNode;
};

export default function SEO({ title, description, url, image, children }: Props) {
  const site = process.env.NEXT_PUBLIC_SITE_NAME || "AMIT CSC & TRAVEL";
  const fullTitle = title ? `${title} — ${site}` : site;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description || "Professional CSC, Travel, Templates and Tools portal."} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || ""} />
      {url && <meta property="og:url" content={url} />}
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      {children}
    </>
  );
}

import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/readex-pro";
import "../globals.css";
import { jsonLd, metaFor } from "@/lib/meta";

export { viewport } from "@/lib/meta";
export const metadata = metaFor("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd("en")) }} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('acd-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}",
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{"[data-reveal],[data-reveal] .w,[data-reveal] .l,[data-reveal] .reel{opacity:1!important;transform:none!important}.intro{display:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}

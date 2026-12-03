import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/readex-pro";
import "../globals.css";
import { metaFor } from "@/lib/meta";

export { viewport } from "@/lib/meta";
export const metadata = metaFor("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <noscript>
          <style>{"[data-reveal],[data-reveal] .w,[data-reveal] .l,[data-reveal] .chips li,[data-reveal] .reel{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}

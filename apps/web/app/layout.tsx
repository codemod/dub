import { useTranslations } from "next-intl";
import { geistMono, inter, satoshi } from "@/styles/fonts";
import "@/styles/globals.css";
import { cn, constructMetadata } from "@dub/utils";
import Script from "next/script";
import RootProviders from "./providers";

export const metadata = constructMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
const t = useTranslations("root-layout");

  return (
    <html
      lang="en"
      className={cn(satoshi.variable, inter.variable, geistMono.variable)}
    >
      <body>
        <RootProviders>{children}</RootProviders>

        <Script id="set-theme" strategy="beforeInteractive">
          {t('scripts.theme-detection-embed')}
        </Script>
      </body>
    </html>
  );
}

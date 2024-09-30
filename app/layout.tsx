import StyledComponentsRegistry from "@/lib/registery";
import "@fontsource/lato";
import { GlobalStyles } from "./styles";
import Footer from "@/component/ui/Footer/Footer";
import Navbar from "@/component/ui/Navbar/Navbar";
// import { assets } from "@/public/assets";
import { Metadata } from "next";
import Providers from "@/utils/Providers";
import { assets } from "@/public/assets";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import LocationModal from "@/component/locationModal";

export const metadata: Metadata = {
  title: {
    default: "Diboruwa",
    template: "%s | Diboruwa",
  },
  description: "Diboruwa - One-Stop App for Home Services | Kano | Northern Nigeria | Food | Laundry | Cleaning",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://",
    // site_name: "D",
  },
};


export default function RootLayout({
  children,
  authModal,
}: {
  children: React.ReactNode;
  authModal: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <Providers>
          <LocationModal />
          <Navbar />
          {authModal}

          <main>{children}</main>
          {/* <Analytics /> */}
          {/* <SpeedInsights /> */}
          <Footer />
          <GlobalStyles />
        </Providers>
      </body>
    </html>
  );
}

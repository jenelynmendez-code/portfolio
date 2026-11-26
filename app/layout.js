import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import Spotlight from "./Spotlight";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Mendez | Portfolio",
  description: "Portfolio of a student developer building web and Android apps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Spotlight />
        {children}
      </body>
    </html>
  );
}
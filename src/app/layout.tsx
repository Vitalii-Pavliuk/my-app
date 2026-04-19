import Providers from "../components/Providers/providers";
import { getSession } from "../auth";
import Header from "@/components/Header/Header";
import Rain from "@/components/Rain/Rain";
import { Cinzel } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <html lang="en" className={cinzel.variable}>
      <body>
        <Rain />
        <Providers session={session}>
          <Header/>
          {children}
        </Providers>
      </body>
    </html>
  );
}
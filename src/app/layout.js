import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Solvanta | Home Energy Saver Loan",
  description:
    "Take control of your energy costs with a 0% interest, no-fee loan funded by the NSW Government.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-brighte-navy">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}

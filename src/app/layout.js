import { Inter, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "../store/providers";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/client/navbar/Navbar";
import HideNavbar from "./components/client/HideNavbar";
import Footer from "./components/client/Footer";
import ClientOnlyAOS from "./components/client/ClientOnlyAOS";
import { ThemeProvider } from "./components/client/ThemeProvider";
import RouteProgress from "./components/client/RouteProgress";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: {
    template: `%s | NKBGS | N.K Bagrodia Global School - Excellence in Education`,
    default: "NKBGS | N.K Bagrodia Global School",
  },
  description:
    "NKBGS | N.K Bagrodia Global School - Providing quality education, holistic development, values-based learning, extracurricular activities, and a nurturing environment for students in Dwarka, Delhi, India.",
  keywords: [
    "School website",
    "Educational institute",
    "Academic excellence",
    "Best school in Dwarka",
    "Best school in Delhi",
    "Best school in India",
    "Quality education",
    "Student learning",
    "School admission",
    "Top CBSE school",
    "Schools in Dwarka, Delhi",
    "Secotor-17 Dwarka Delhi India educational institute",
    "Secotor-17 Dwarka Delhi India private school",
    "Top schools in Dwarka",
    "Affordable schools in Dwarka Delhi",
    "Holistic education",
    "Innovative teaching methods",
    "Extracurricular activities",
    "Sports and athletics",
    "Science and technology programs",
    "Art and music education",
    "STEM education",
    "Modern classrooms",
    "Digital learning tools",
    "Library and lab facilities",
    "Safe school campus",
    "Transport services",
    "Playgrounds and sports facilities",
    "Parent-teacher collaboration",
    "Child development",
    "Inclusive education",
    "Nurturing environment",
    "Leadership programs",
    "Moral and ethical values",
    "Best schools near me",
    "Admissions open",
    "Top-rated schools in Dwarka, Delhi, India",
    "Delhi school admission process",
    "Affordable school fees",
  ],
  openGraph: {
    title: {
      template: `%s | NKBGS | N.K Bagrodia Global School`,
      default: "NKBGS | N.K Bagrodia Global School",
    },
    url: "https://nkbgs.vercel.app/",
    type: "website",
    siteName: "NKBGS | N.K Bagrodia Global School",
    images: [
      {
        // url: "/api/og?title=NKBGS+|+N.K+Bagrodia+Global+School",
        url:"https://nkbgs.vercel.app/images/og.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('nkbgs-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var theme = (saved === 'dark' || saved === 'light') ? saved : (prefersDark ? 'dark' : 'light');
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      document.documentElement.style.colorScheme = theme;
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${playfair.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] antialiased overflow-x-hidden transition-colors duration-200">
        <ThemeProvider>
          <Providers>
            <RouteProgress />
            <HideNavbar>
              <Navbar />
            </HideNavbar>
            <ClientOnlyAOS />
            <main className="min-h-screen bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] transition-colors duration-200">
              {children}
            </main>
            <HideNavbar>
              <Footer />
            </HideNavbar>
            <Toaster position="top-right" />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

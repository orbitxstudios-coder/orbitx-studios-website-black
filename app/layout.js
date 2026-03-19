import "./globals.css";

export const metadata = {
  title: "OrbitX Studios | BUILD + LAUNCH",
  description:
    "OrbitX Studios — A digital agency specializing in Web Development, Social Media Marketing, and AI Automation. We build and launch brands into orbit.",
  keywords: "web development, social media marketing, AI automation, digital agency, OrbitX Studios",
  openGraph: {
    title: "OrbitX Studios | BUILD + LAUNCH",
    description: "We build digital experiences that launch brands into orbit.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

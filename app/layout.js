import "./globals.css";

export const metadata = {
  title: "Content Calendar | Agency Portfolio",
  description: "One-week social content plan showcasing a real event shoot."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

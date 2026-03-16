import "./globals.css";

export const metadata = {
  title: "Mushee Prism",
  description: "The intelligence layer for real-world assets.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

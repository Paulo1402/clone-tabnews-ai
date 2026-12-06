export const metadata = {
  title: "Sample site",
  description: "A minimal Next.js sample site.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

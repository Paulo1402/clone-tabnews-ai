import "./globals.css";

export const metadata = {
  title: "TabNews Clone — Em construção",
  description:
    "Um projeto de reconstrução do TabNews, feito para aprender construindo. Acompanhe o início dessa jornada.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

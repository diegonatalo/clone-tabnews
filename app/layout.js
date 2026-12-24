export const metadata = {
  title: "Clone TabNews",
  description: "Projeto de estudo que recria o TabNews, com Next.js e React.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

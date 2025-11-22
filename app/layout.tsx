export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <header style={{ padding: "8px", background: "#eee" }}>
          <p style={{ color: "#fff" }}>Header</p>
        </header>
        {children}
        <footer style={{ padding: "8px", color: "#fff", background: "#eee" }}>
          <p>Footer</p>
        </footer>
      </body>
    </html>
  );
}

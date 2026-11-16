export const metadata = { title: "clone-tabnews-ia" };

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          display: "grid",
          placeItems: "center",
          height: "100vh",
          margin: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}

import SwRegister from "./sw-register";

export const metadata = { title: "มีด่านบอกด้วย — นครราชสีมา" };
export const viewport = { themeColor: "#0f1115" };

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body
        style={{
          fontFamily: "system-ui, 'Noto Sans Thai', sans-serif",
          maxWidth: 720,
          margin: "0 auto",
          padding: 16,
          background: "#0f1115",
          color: "#e6e6e6",
        }}
      >
        {children}
        <SwRegister />
      </body>
    </html>
  );
}

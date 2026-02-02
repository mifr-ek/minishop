import "@/styles/globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "MiniShop",
  description: "Simple webshop til eksamen",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}

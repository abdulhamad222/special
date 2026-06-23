import "./globals.css";;

export const metadata = {
  title: "FORYOU",
  description: "FORYOU WEBSITE",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

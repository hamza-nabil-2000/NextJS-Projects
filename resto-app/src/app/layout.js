import "./globals.css";

export const metadata = {
  title: {
    default: "RestoBite | Food Delivery",
    template: "%s | RestoBite",
  },
  description: "Designed and Developed by Hamza Nabil",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

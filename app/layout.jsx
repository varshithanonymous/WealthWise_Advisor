import "./globals.css";

export const metadata = { 
  title: "WealthWise Advisor - Comprehensive Financial Advisory Services",
  description: "Achieve financial freedom with WealthWise Advisor. Explore our retirement planning, investment management, tax strategies, and estate planning services. Schedule a free consultation today!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
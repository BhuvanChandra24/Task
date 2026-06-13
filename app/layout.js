import "./globals.css";

export const metadata = {
  title: "Task Manager — Stay on top of your day",
  description:
    "A modern task management app built with Next.js, Zustand, and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

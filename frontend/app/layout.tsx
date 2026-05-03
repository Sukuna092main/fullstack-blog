import { Toaster } from "react-hot-toast";
import './globals.css';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html>
      <body className="bg-white text-black">
        {children}
        <Toaster position="top-right"/>
      </body>
    </html>
  )
}
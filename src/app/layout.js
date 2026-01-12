import "./globals.css";
import Navbar from "@/components/Navbar";
import Lightbox from "@/components/Lightbox";

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Navbar />
        
        <main>
          {children}
        </main>

        <Lightbox />

        <footer>
          <div className="container">
            <p>&copy; 2026 Онлайн Галерея. Все права защищены.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
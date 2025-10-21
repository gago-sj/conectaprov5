import './globals.css';
import { ThemeProvider } from '../components/ThemeProvider';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'ConectaPro — Do orçamento à solução',
  description: 'Receba orçamentos, compare propostas e contrate profissionais verificados.',
  icons: [{ rel: 'icon', url: '/logo-light.svg' }]
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="container-max py-10">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

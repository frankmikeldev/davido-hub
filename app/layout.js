import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import Navbar from './components/Navbar';
import BootstrapClient from './components/BootstrapClient';
import GlobalLoader from './components/GlobalLoader';

export const metadata = {
  title: "Davido Hub",
  description: "All about Davido – lifestyle, tours, shows, and more.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.jpg", type: "image/jpeg" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <BootstrapClient />
        <Navbar />
        <GlobalLoader />
        {children}
      </body>
    </html>
  );
}

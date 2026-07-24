import './globals.css';
import Providers from '@/store/Providers';

export const metadata = {
  title: 'CMS Admin Panel',
  description: 'Administration panel for managing website content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

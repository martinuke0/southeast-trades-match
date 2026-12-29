import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Southeast Trades Match',
  description: 'Get HVAC and plumbing help fast in FL, GA, TX, SC',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}

import '../styles/globals.css';
import AppNavbar from '../components/AppNavbar';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TaskFlow - Minimalist Productivity',
    description: 'Sleek, fast, and professional task management.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <AppNavbar />
                <main>{children}</main>
                <Footer />
                <ChatWidget />
            </body>
        </html>
    );
}

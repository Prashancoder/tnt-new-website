import './globals.css';

export const metadata = {
    title: 'T&T Realty',
    description: 'Premium Real Estate Services',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}

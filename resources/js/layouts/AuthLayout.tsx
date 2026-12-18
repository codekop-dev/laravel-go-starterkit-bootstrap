import type { ReactNode } from 'react';
import { FlashNotice } from '../components/FlashNotice';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    return (
        <main className="auth-page container-fluid d-flex align-items-center justify-content-center px-3 py-5">
            <section className="auth-card w-100">
                <div className="text-center mb-4">
                    <div className="brand-mark mx-auto mb-3">L</div>
                    <h1 className="h3 fw-semibold mb-2">{title}</h1>
                    <p className="text-secondary mb-0">{subtitle}</p>
                </div>
                <FlashNotice />
                {children}
            </section>
        </main>
    );
}

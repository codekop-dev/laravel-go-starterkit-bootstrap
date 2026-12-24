import type { ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { FlashNotice } from '../components/FlashNotice';

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    return (
        <main className="auth-page">
            <section className="auth-panel">
                <Link className="auth-brand" href="/" aria-label="Laravel Go home">
                    <span className="laravel-mark"><i className="bi bi-layers-fill" aria-hidden="true" /></span>
                    <span>Laravel <strong>Go</strong></span>
                </Link>

                <div className="auth-content">
                    <div className="auth-heading">
                        <p className="auth-eyebrow">YOUR WORKSPACE</p>
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                    </div>
                    <FlashNotice />
                    {children}
                    <p className="auth-legal">Your account details stay private and secure.</p>
                </div>

                <footer className="auth-footer">© Laravel Go <span>Built for better work.</span></footer>
            </section>

            <aside className="auth-story" aria-label="Workspace introduction">
                <div className="story-grid" />
                <div className="story-orbit story-orbit-one" />
                <div className="story-orbit story-orbit-two" />
                <div className="story-content">
                    <span className="story-badge"><span /> A fresh start for your work</span>
                    <h2>Make room for<br /><em>great things.</em></h2>
                    <p>A calm, focused space to keep your work moving and your ideas close.</p>
                    <div className="story-card">
                        <div className="story-card-icon"><i className="bi bi-stars" aria-hidden="true" /></div>
                        <div><strong>Simple by design</strong><span>Everything you need, right where you need it.</span></div>
                        <i className="bi bi-arrow-up-right story-arrow" aria-hidden="true" />
                    </div>
                </div>
                <div className="story-note"><i className="bi bi-shield-check" aria-hidden="true" /> A secure space for your account</div>
            </aside>
        </main>
    );
}

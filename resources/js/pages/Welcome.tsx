import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <main className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
            <section className="text-center" style={{ maxWidth: 520 }}>
                <div className="brand-mark mx-auto mb-4">L</div>
                <h1 className="display-5 fw-semibold mb-3">A simpler workspace starts here.</h1>
                <p className="lead text-secondary mb-4">Sign in to continue or create an account to get started.</p>
                <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                    <Link className="btn btn-primary px-4" href="/login">
                        Sign in
                    </Link>
                    <Link className="btn btn-outline-secondary px-4" href="/register">
                        Create account
                    </Link>
                </div>
            </section>
        </main>
    );
}

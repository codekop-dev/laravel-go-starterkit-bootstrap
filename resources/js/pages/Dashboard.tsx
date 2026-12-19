import { Head, Link } from '@inertiajs/react';
import { FlashNotice } from '../components/FlashNotice';
import { DashboardLayout } from '../layouts/DashboardLayout';

interface Props {
    user: {
        name: string;
        email: string;
        avatar: string;
    };
}

export default function Dashboard({ user }: Props) {
    return (
        <DashboardLayout name={user.name} avatar={user.avatar}>
            <Head title="Dashboard" />
            <header className="mb-4 mb-lg-5">
                <p className="small text-primary fw-semibold mb-2">OVERVIEW</p>
                <h1 className="h2 fw-semibold mb-2">Welcome, {user.name.split(' ')[0]}</h1>
                <p className="text-secondary mb-0">You&apos;re signed in. Your workspace is ready.</p>
            </header>
            <FlashNotice />
            <section className="card border-0 shadow-sm account-card">
                <div className="card-body p-4 p-lg-5">
                    <div className="d-flex align-items-center justify-content-between mb-4">
                        <div>
                            <h2 className="h5 fw-semibold mb-1">Account details</h2>
                            <p className="small text-secondary mb-0">Your profile information</p>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                            {user.avatar ? (
                                <img className="account-avatar" src={user.avatar} alt="" />
                            ) : (
                                <span className="account-avatar">{user.name.slice(0, 1).toUpperCase()}</span>
                            )}
                            <Link className="btn btn-outline-primary btn-sm" href="/profile/edit">
                                Edit profile
                            </Link>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-12 col-md-6">
                            <div className="small text-secondary mb-1">Name</div>
                            <div className="fw-medium">{user.name}</div>
                        </div>
                        <div className="col-12 col-md-6">
                            <div className="small text-secondary mb-1">Email address</div>
                            <div className="fw-medium">{user.email}</div>
                        </div>
                    </div>
                </div>
            </section>
        </DashboardLayout>
    );
}

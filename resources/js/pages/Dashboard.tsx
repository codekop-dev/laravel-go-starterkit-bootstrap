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
            <header className="dashboard-heading">
                <div><p className="dashboard-eyebrow">YOUR WORKSPACE</p><h1>Good to see you, {user.name.split(' ')[0]} <span>✦</span></h1><p>Here&apos;s a little overview of your account.</p></div>
                <Link className="dashboard-edit-link" href="/profile/edit"><i className="bi bi-sliders2" aria-hidden="true" /> Manage profile</Link>
            </header>
            <FlashNotice />
            <section className="dashboard-welcome">
                <div className="welcome-copy"><span className="welcome-chip"><i className="bi bi-sun" aria-hidden="true" /> YOUR DAY, YOUR WAY</span><h2>A clear space<br />for what&apos;s next.</h2><p>Your workspace is all set. Keep your account details up to date and make this space your own.</p><Link href="/profile/edit" className="welcome-action">Update your profile <i className="bi bi-arrow-right" aria-hidden="true" /></Link></div>
                <div className="welcome-art" aria-hidden="true"><div className="welcome-art-ring ring-one" /><div className="welcome-art-ring ring-two" /><div className="welcome-art-spark spark-one">✦</div><div className="welcome-art-spark spark-two">✳</div><div className="welcome-art-card"><i className="bi bi-check2" /><span>Workspace ready</span></div><div className="welcome-art-orb"><i className="bi bi-layers-fill" /></div></div>
            </section>
            <section className="dashboard-grid">
                <article className="dashboard-card account-overview-card">
                    <div className="dashboard-card-heading"><div><span className="card-kicker">ACCOUNT</span><h2>Your details</h2></div><Link href="/profile/edit" aria-label="Edit account details"><i className="bi bi-arrow-up-right" aria-hidden="true" /></Link></div>
                    <div className="account-identity">{user.avatar ? <img className="account-avatar account-avatar-large" src={user.avatar} alt="" /> : <span className="account-avatar account-avatar-large">{user.name.slice(0, 1).toUpperCase()}</span>}<div><strong>{user.name}</strong><span>Workspace member</span></div><span className="account-status"><i />Active</span></div>
                    <div className="account-detail-list"><div><span><i className="bi bi-person" aria-hidden="true" />Full name</span><strong>{user.name}</strong></div><div><span><i className="bi bi-envelope" aria-hidden="true" />Email address</span><strong>{user.email}</strong></div></div>
                </article>
                <article className="dashboard-card next-step-card"><div className="next-step-icon"><i className="bi bi-stars" aria-hidden="true" /></div><span className="card-kicker">A GOOD NEXT STEP</span><h2>Make it yours.</h2><p>Add a profile photo and keep your details current so your workspace feels like home.</p><Link href="/profile/edit" className="next-step-link">Personalize your profile <i className="bi bi-arrow-right" aria-hidden="true" /></Link><div className="next-step-decoration" aria-hidden="true">✳</div></article>
            </section>
            <div className="dashboard-bottom-note"><i className="bi bi-lock" aria-hidden="true" /><span>Your account details are private and secure.</span><span className="dashboard-bottom-spacer" /><span>Need a change? <Link href="/profile/edit">Visit settings</Link></span></div>
        </DashboardLayout>
    );
}

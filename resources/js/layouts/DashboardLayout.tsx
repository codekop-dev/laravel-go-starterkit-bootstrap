import { Link, useForm } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

interface DashboardLayoutProps {
    name: string;
    avatar?: string;
    children: ReactNode;
}

export function DashboardLayout({ name, avatar = '', children }: DashboardLayoutProps) {
    const logout = useForm({});
    const [sidebarVisible, setSidebarVisible] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(max-width: 991.98px)');
        const update = () => setIsMobile(media.matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);

    function toggleSidebar() {
        if (window.matchMedia('(max-width: 991.98px)').matches) {
            setMobileSidebarOpen((open) => !open);
            return;
        }
        setSidebarVisible((visible) => !visible);
    }

    return (
        <div className="admin-layout">
            {mobileSidebarOpen && <button className="sidebar-backdrop d-lg-none" type="button" aria-label="Close navigation" onClick={() => setMobileSidebarOpen(false)} />}
            <aside id="admin-sidebar" className={`admin-sidebar${sidebarVisible ? '' : ' is-hidden'}${mobileSidebarOpen ? ' is-open' : ''}`}>
                <Link className="admin-brand" href="/dashboard">
                    <span className="laravel-mark"><i className="bi bi-layers-fill" aria-hidden="true" /></span>
                    <span>Laravel <strong>Go</strong></span>
                </Link>
                <div className="sidebar-user">
                    {avatar ? <img className="account-avatar" src={avatar} alt="" /> : <span className="account-avatar">{name.slice(0, 1).toUpperCase()}</span>}
                    <div className="min-w-0"><div className="fw-semibold text-truncate">{name}</div><div className="sidebar-user-caption">Personal workspace</div></div>
                </div>
                <nav className="admin-nav" aria-label="Main navigation">
                    <div className="admin-nav-label">WORKSPACE</div>
                    <Link className="admin-nav-link active" href="/dashboard" onClick={() => setMobileSidebarOpen(false)}>
                        <i className="bi bi-grid-1x2" aria-hidden="true" /><span>Overview</span>
                    </Link>
                    <div className="admin-nav-label mt-4">PREFERENCES</div>
                    <Link className="admin-nav-link" href="/profile/edit" onClick={() => setMobileSidebarOpen(false)}>
                        <i className="bi bi-person" aria-hidden="true" /><span>Profile settings</span>
                    </Link>
                </nav>
                <div className="sidebar-help"><div className="sidebar-help-icon"><i className="bi bi-lightbulb" aria-hidden="true" /></div><strong>Keep it simple.</strong><span>Your workspace is ready when you are.</span></div>
                <div className="sidebar-footer"><span className="sidebar-online-dot" /> All systems operational</div>
            </aside>

            <div className={`admin-main${sidebarVisible ? '' : ' sidebar-hidden'}`}>
                <nav className="admin-navbar" aria-label="Top navigation">
                    <div className="d-flex align-items-center gap-3">
                        <button className="sidebar-toggle" type="button" aria-label="Toggle sidebar" aria-controls="admin-sidebar" aria-expanded={isMobile ? mobileSidebarOpen : sidebarVisible} onClick={toggleSidebar}>
                            <i className="bi bi-list" aria-hidden="true" />
                        </button>
                        <div className="admin-breadcrumb"><span>Workspace</span><i className="bi bi-chevron-right" aria-hidden="true" /><strong>Overview</strong></div>
                    </div>
                    <div className="position-relative">
                        <button className="profile-menu-toggle" type="button" aria-expanded={profileDropdownOpen} aria-haspopup="true" onClick={() => setProfileDropdownOpen((open) => !open)}>
                            {avatar ? <img className="account-avatar account-avatar-sm" src={avatar} alt="" /> : <span className="account-avatar account-avatar-sm">{name.slice(0, 1).toUpperCase()}</span>}
                            <span className="small fw-semibold d-none d-sm-inline">{name}</span><i className="bi bi-chevron-down small" aria-hidden="true" />
                        </button>
                        {profileDropdownOpen && <div className="profile-dropdown">
                            <Link className="dropdown-item" href="/profile/edit" onClick={() => setProfileDropdownOpen(false)}><i className="bi bi-person me-2" aria-hidden="true" />Account settings</Link>
                            <div className="dropdown-divider" />
                            <button className="dropdown-item text-danger" type="button" disabled={logout.processing} onClick={() => { setProfileDropdownOpen(false); logout.post('/logout'); }}><i className="bi bi-box-arrow-right me-2" aria-hidden="true" />Sign out</button>
                        </div>}
                    </div>
                </nav>
                <main className="admin-content">{children}</main>
                <footer className="admin-footer"><span>Laravel Go</span><span>Made for your next big thing <i className="bi bi-heart-fill" aria-hidden="true" /></span></footer>
            </div>
        </div>
    );
}

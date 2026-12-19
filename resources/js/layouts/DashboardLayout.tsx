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

    function submitLogout() {
        logout.post('/logout');
    }

    function toggleSidebar() {
        if (window.matchMedia('(max-width: 991.98px)').matches) {
            setMobileSidebarOpen((open) => !open);
            return;
        }

        setSidebarVisible((visible) => !visible);
    }

    return (
        <div className="admin-layout min-vh-100">
            {mobileSidebarOpen && (
                <button
                    className="sidebar-backdrop d-lg-none"
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}
            <aside
                id="admin-sidebar"
                className={`admin-sidebar${sidebarVisible ? '' : ' is-hidden'}${mobileSidebarOpen ? ' is-open' : ''}`}
            >
                <Link className="admin-brand" href="/dashboard">
                    <span className="brand-mark brand-mark-sm">L</span>
                    <span>Laravel Go</span>
                </Link>
                <div className="sidebar-user">
                    {avatar ? (
                        <img className="account-avatar" src={avatar} alt="" />
                    ) : (
                        <span className="account-avatar">{name.slice(0, 1).toUpperCase()}</span>
                    )}
                    <div className="min-w-0">
                        <div className="fw-semibold text-truncate">{name}</div>
                        <div className="sidebar-user-caption">Signed in</div>
                    </div>
                </div>
                <nav className="admin-nav" aria-label="Main navigation">
                    <div className="admin-nav-label">MAIN NAVIGATION</div>
                    <Link className="admin-nav-link" href="/dashboard" onClick={() => setMobileSidebarOpen(false)}>
                        Dashboard
                    </Link>
                    <div className="admin-nav-label mt-4">ACCOUNT</div>
                    <Link className="admin-nav-link" href="/profile/edit" onClick={() => setMobileSidebarOpen(false)}>
                        Edit profile
                    </Link>
                </nav>
            </aside>
            <div className={`admin-main d-flex flex-column min-vh-100${sidebarVisible ? '' : ' sidebar-hidden'}`}>
                <nav className="admin-navbar navbar bg-white border-bottom px-3 px-lg-4" aria-label="Top navigation">
                    <button
                        className="btn btn-light sidebar-toggle me-2"
                        type="button"
                        aria-label="Toggle sidebar"
                        aria-controls="admin-sidebar"
                        aria-expanded={isMobile ? mobileSidebarOpen : sidebarVisible}
                        onClick={toggleSidebar}
                    >
                        <i className="bi bi-list" aria-hidden="true" />
                    </button>
                    <Link className="navbar-brand d-lg-none fw-semibold" href="/dashboard">
                        Laravel Go
                    </Link>
                    <div className="admin-breadcrumb d-none d-lg-block">
                        Home <span>/</span> Workspace
                    </div>
                    <div className="ms-auto position-relative">
                        <button
                            className="profile-menu-toggle btn btn-light d-flex align-items-center gap-2"
                            type="button"
                            aria-expanded={profileDropdownOpen}
                            aria-haspopup="true"
                            onClick={() => setProfileDropdownOpen((open) => !open)}
                        >
                            {avatar ? (
                                <img className="account-avatar account-avatar-sm" src={avatar} alt="" />
                            ) : (
                                <span className="account-avatar account-avatar-sm">
                                    {name.slice(0, 1).toUpperCase()}
                                </span>
                            )}
                            <span className="small d-none d-sm-inline">{name}</span>
                            <i className="bi bi-chevron-down small" aria-hidden="true" />
                        </button>
                        {profileDropdownOpen && (
                            <div className="profile-dropdown shadow-sm">
                                <Link
                                    className="dropdown-item"
                                    href="/profile/edit"
                                    onClick={() => setProfileDropdownOpen(false)}
                                >
                                    <i className="bi bi-person me-2" aria-hidden="true" /> Profile
                                </Link>
                                <div className="dropdown-divider" />
                                <button
                                    className="dropdown-item text-danger"
                                    type="button"
                                    onClick={() => {
                                        setProfileDropdownOpen(false);
                                        submitLogout();
                                    }}
                                    disabled={logout.processing}
                                >
                                    <i className="bi bi-box-arrow-right me-2" aria-hidden="true" /> Sign out
                                </button>
                            </div>
                        )}
                    </div>
                </nav>
                <main className="admin-content flex-grow-1 p-3 p-lg-4">{children}</main>
                <footer className="admin-footer px-3 px-lg-4 py-3 small text-secondary">
                    <span>Laravel Go Starter Kit</span>
                    <span className="ms-auto">Bootstrap 5</span>
                </footer>
            </div>
        </div>
    );
}

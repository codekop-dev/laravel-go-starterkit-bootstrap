import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { FlashNotice } from '../../components/FlashNotice';
import { AvatarUpload } from '../../components/AvatarUpload';
import { SubmitButton } from '../../components/SubmitButton';
import { TextField } from '../../components/TextField';
import { DashboardLayout } from '../../layouts/DashboardLayout';

interface Props {
    user: {
        name: string;
        email: string;
        avatar: string;
    };
}

export default function EditProfile({ user }: Props) {
    const form = useForm({ name: user.name, email: user.email, avatar: null as File | null });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put('/profile', { forceFormData: true });
    }

    return (
        <DashboardLayout name={user.name} avatar={user.avatar}>
            <Head title="Edit profile" />
            <div className="profile-page-header d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3 mb-4">
                <div>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb small mb-2">
                            <li className="breadcrumb-item">
                                <Link href="/dashboard">Dashboard</Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Profile
                            </li>
                        </ol>
                    </nav>
                    <h1 className="h3 fw-semibold mb-1">Edit profile</h1>
                    <p className="text-secondary mb-0">Manage your profile photo, name, and email address.</p>
                </div>
                <Link className="btn btn-outline-secondary btn-sm" href="/dashboard">
                    <i className="bi bi-arrow-left me-1" aria-hidden="true" /> Back to dashboard
                </Link>
            </div>

            <section className="card profile-card border-0 shadow-sm">
                <div className="card-header bg-white border-bottom px-4 py-3">
                    <div className="d-flex align-items-center gap-3">
                        <span className="profile-section-icon">
                            <i className="bi bi-person-vcard" aria-hidden="true" />
                        </span>
                        <div>
                            <h2 className="h6 fw-semibold mb-1">Personal information</h2>
                            <p className="small text-secondary mb-0">These details identify your account.</p>
                        </div>
                    </div>
                </div>
                <div className="card-body p-4">
                    <FlashNotice />
                    <form onSubmit={submit}>
                        <AvatarUpload
                            currentUrl={user.avatar}
                            file={form.data.avatar}
                            error={form.errors.avatar}
                            onChange={(file) => form.setData('avatar', file)}
                        />
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <TextField
                                    id="name"
                                    label="Name"
                                    name="name"
                                    autoComplete="name"
                                    value={form.data.name}
                                    error={form.errors.name}
                                    onChange={(event) => form.setData('name', event.target.value)}
                                />
                            </div>
                            <div className="col-12 col-md-6">
                                <TextField
                                    id="email"
                                    label="Email address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={form.data.email}
                                    error={form.errors.email}
                                    onChange={(event) => form.setData('email', event.target.value)}
                                />
                            </div>
                        </div>
                        <div className="profile-form-footer d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-3 pt-4">
                            <p className="small text-secondary mb-0">
                                <i className="bi bi-info-circle me-1" aria-hidden="true" /> Changes apply immediately.
                            </p>
                            <div className="d-flex justify-content-end gap-2">
                                <Link className="btn btn-light border" href="/dashboard">
                                    Cancel
                                </Link>
                                <SubmitButton className="px-4" processing={form.processing}>
                                    Save changes
                                </SubmitButton>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </DashboardLayout>
    );
}

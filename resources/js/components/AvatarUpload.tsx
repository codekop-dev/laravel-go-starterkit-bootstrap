import { useEffect, useState } from 'react';

interface AvatarUploadProps {
    currentUrl: string;
    file: File | null;
    error?: string;
    onChange: (file: File | null) => void;
}

export function AvatarUpload({ currentUrl, file, error, onChange }: AvatarUploadProps) {
    const [previewUrl, setPreviewUrl] = useState('');

    useEffect(() => {
        if (!file) {
            setPreviewUrl('');
            return;
        }

        const objectUrl = URL.createObjectURL(file);
        setPreviewUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [file]);

    const imageUrl = previewUrl || currentUrl;

    return (
        <div className="mb-4">
            <label className="form-label" htmlFor="avatar">
                Profile photo
            </label>
            <div className="d-flex align-items-center gap-3">
                {imageUrl ? (
                    <img className="account-avatar avatar-preview" src={imageUrl} alt="Profile avatar preview" />
                ) : (
                    <span className="account-avatar avatar-preview" aria-hidden="true">
                        <i className="bi bi-person-fill" />
                    </span>
                )}
                <div className="flex-grow-1">
                    <input
                        id="avatar"
                        name="avatar"
                        type="file"
                        accept="image/jpeg,image/png,image/gif,image/bmp,image/webp"
                        className={`form-control${error ? ' is-invalid' : ''}`}
                        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'avatar-error avatar-help' : 'avatar-help'}
                    />
                    {error && (
                        <div id="avatar-error" className="invalid-feedback">
                            {error}
                        </div>
                    )}
                    <div id="avatar-help" className="form-text">
                        Choose an image up to 2 MB.
                    </div>
                </div>
            </div>
        </div>
    );
}

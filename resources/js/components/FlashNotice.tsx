import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export function FlashNotice() {
    const { flash } = usePage();
    const status = typeof flash.status === 'string' ? flash.status : undefined;
    const [visible, setVisible] = useState(Boolean(status));

    useEffect(() => {
        if (!status) {
            setVisible(false);
            return;
        }

        setVisible(true);
        const timeout = window.setTimeout(() => setVisible(false), 4000);

        return () => window.clearTimeout(timeout);
    }, [status]);

    if (!status || !visible) {
        return null;
    }

    return (
        <div className="alert alert-success alert-dismissible fade show notification-alert w-100" role="status">
            <i className="bi bi-check-circle-fill me-2" aria-hidden="true" />
            {status}
            <button
                className="btn-close"
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setVisible(false)}
            />
        </div>
    );
}

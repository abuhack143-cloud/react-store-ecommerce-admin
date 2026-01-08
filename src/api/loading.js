import { useEffect, useState } from 'react';
import { useLocation } from "react-router-dom";
export function LoadingOverlay() {
    return (
        <div className="position-fixed bottom-0 start-0 end-0 p-3  d-flex justify-content-center align-items-center z-3 bg-dark bg-opacity-75 spinnerbg" style={{
            zIndex: 9999,
            animation: 'slideUp 0.4s ease-out',

        }}>
            <div className="spinner-border text-white opacity-100" role="status">

            </div>
        </div>
    );
}

export function LayoutWithLoader() {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timeout = setTimeout(() => setLoading(false), 500); // عرض التحميل لمدة نصف ثانية
        return () => clearTimeout(timeout);
    }, [location]);

    return (
        <>

            {loading && <LoadingOverlay />}
        </>
    );
}
import { useState, useEffect } from 'react';

// export var server = "http://173.212.242.194/api/admin";
// export var imageServer = "http://173.212.242.194/api/upload/";
export var server = "http://localhost/ecommerce_database/admin";
export var imageServer = "http://localhost/ecommerce_database/upload/";



// export const server = `${window.location.origin}${window.location.pathname.split('/ecommerce')[0]}/ecommerce_database/admin`;
// export const imageServer = `${window.location.origin}${window.location.pathname.split('/ecommerce')[0]}/upload/`;

// const baseUrl = window.location.origin;

// let server;
// let imageServer;
// server = `${baseUrl}/api/admin`;
// imageServer = `${baseUrl}/upload/`;


// export { server };

// export { imageServer };



export const authFetch = (url, options = {}) => {
    const token = localStorage.getItem("admin_token");
    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json",
        }
    });
};

export const authFetchMulti = (url, options = {}) => {
    const token = localStorage.getItem("admin_token");
    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            "Authorization": "Bearer " + token,
        }
    });
};




export function UseDatabase(url) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(res => {
                if (res.status === "success" && Array.isArray(res.data)) {
                    setData(res.data);
                } else {
                    setData([]);
                    setError("البيانات غير صحيحة");
                }
                setLoading(false);
            })
            .catch(err => {

                setError("فشل في الاتصال بالخادم");
                setLoading(false);
            });
    }, [url]);

    return { data, loading, error };
}




export function UsePost(url, postData) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!postData) return; // لا ترسل الطلب إذا لم يكن هناك بيانات

        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
        })
            .then(res => res.json())
            .then(res => {
                if (res.status === "success" && Array.isArray(res.data)) {
                    setData(res.data);
                } else {
                    setError("البيانات غير صحيحة");
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("حدث خطأ أثناء إرسال الطلب:", err);
                setError("فشل في الاتصال بالخادم");
                setLoading(false);
            });
    }, [url, postData]);

    return { data, loading, error };
}




export function UsePostManual() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const send = async (url, postData) => {
        setLoading(true);
        setError(null);
        setData([]);

        const isFormData = postData instanceof FormData;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: isFormData ? {} : { 'Content-Type': 'application/json' },
                body: isFormData ? postData : JSON.stringify(postData),
            });

            const res = await response.json();

            if (res.status === "success" && Array.isArray(res.data)) {
                setData(res.data);
            } else {
                setData([]);
                setError("البيانات غير صحيحة أو فارغة");
            }
        } catch (err) {
            console.error("UsePostManual خطأ:", err);
            setError("فشل في الاتصال بالخادم");
        }

        setLoading(false);
    };

    return { data, loading, error, send };
}
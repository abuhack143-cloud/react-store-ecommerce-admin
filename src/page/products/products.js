import { authFetch, server } from '../../api/database';
import { LoadingOverlay } from '../../api/loading';
import { useLocation } from "react-router-dom";
import { Items } from './items';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

export function Products() {
    const location = useLocation();
    const [url, setUrl] = useState("");
    const [category, setCategory] = useState("");

    const [products, setProduct] = useState("");
    const [navlink, setNavLinks] = useState([]);
    const [loading, setLoading] = useState("");

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const cat = params.get("category") || "الكل";
        setCategory(cat);
        const baseUrl = `${server}/products/allProducts.php`;
        setUrl(`${baseUrl}?category=${cat}`);
    }, [location.search]);



    useEffect(() => {
        const asyncFetch = async () => {
            try {
                const res = await authFetch(url);
                const text = await res.text();
                console.log("📦 الرد:", text);
                const json = JSON.parse(text);
                setProduct(json.data);
            } catch (err) {
                console.error("❌ فشل في جلب البيانات:", err);
            } finally {
                setLoading(false);
            }
        };

        asyncFetch(); // ← لا تنسى استدعاء الدالة
    }, [url]);




    useEffect(() => {

        authFetch(`${server}/products/navlinks.php`).then(res => res.json())
            .then((navlinkRes) => {

                setNavLinks(navlinkRes.data || []);

                setLoading(false);
            })
            .catch(err => {
                console.error("❌ فشل في جلب البيانات:", err);
                setLoading(false);
            });
    }, []);







    if (loading) return <LoadingOverlay />;


    return (
        <>
            <nav className="  mt-5 d-none d-lg-block">
                <div className="container">
                    <div className="d-flex justify-content-center overflow-auto gap-2">
                        <NavLink
                            to={`/products?category=الكل`}
                            className={({ isActive }) =>
                                `btn btn-sm rounded-pill px-3 py-1 ${isActive ? "btn-dark text-white" : "btn-outline-secondary"}`
                            }
                        >
                            الكل
                        </NavLink>

                        {navlink.map((item, index) => (
                            <NavLink
                                key={index}
                                to={`/products?category=${item.nav_link}`}
                                className={({ isActive }) =>
                                    `btn btn-sm rounded-pill px-3 py-1 ${isActive ? "btn-dark text-white" : "btn-outline-secondary"}`
                                }
                            >
                                {item.nav_link}
                            </NavLink>
                        ))}
                    </div>
                </div>
            </nav>
            <Items products={products} page={false} category={category} />
        </>
    );
}

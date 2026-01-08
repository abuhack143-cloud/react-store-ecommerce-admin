import { Detail } from '../../function/detail';
import { useContext } from 'react';
import { ModalContext } from '../../context/modalContext';
import { NavLink } from "react-router-dom";
import { imageServer } from '../../api/database';

export function Items({ products, page, category }) {

    const { modal, openModal } = useContext(ModalContext);

    // --- NEW: Helper function to render price with discount logic ---
    const renderPrice = (item, isMobile = false) => {
        // Check if there's a valid discount price (not null/empty and less than original price)
        if (item.item_discount_price != null && item.item_discount_price !== '' && parseFloat(item.item_discount_price) < parseFloat(item.item_price)) {
            return (
                <div className='d-flex flex-column align-items-start'>
                    <p className={`text-muted mb-0 ${isMobile ? 'fs-7' : 'fs-6'}`} style={{ textDecoration: 'line-through' }}>
                        {item.item_price}
                    </p>
                    <p className={`${isMobile ? 'fs-6' : 'fs-5'} fw-bold text-danger mb-0`}>
                        {item.item_discount_price}
                    </p>
                </div>
            );
        } else {
            // If no discount, show original price only
            return <p className={`${isMobile ? 'fs-6' : 'fs-5'} fw-bold`}>{item.item_price}</p>;
        }
    };
    // -------------------------------------------------------------------


    const cardItems = (products || []).map(item => (
        <div className="col" key={item.item_id}>
            <div className="card d-flex flex-column border-1 rounded-4 overflow-hidden card-hover" style={{ width: "90%", height: "307px" }}>
                <div className="image-wrapper" style={{ flex: "0 0 200px", overflow: "hidden" }}>
                    <button type='button' className='border-0 bg-white w-100 h-100' onClick={() => openModal(item)} >
                        <img src={imageServer + item.item_image} className="card-img-top image-zoom" alt="..." style={{
                            width: "85%", height: "100%", objectFit: "cover", transition: "transform 0.2s ease"
                        }} />
                    </button>
                </div>
                <div className="card-body pb-0 d-flex flex-column justify-content-between">
                    <h5 className="card-title fw-bold text-truncate" style={{ fontSize: "14px" }}>{item.item_name}</h5>
                    <div className='d-flex justify-content-between pt-3'> {/* Added div for flex */}
                        {renderPrice(item)} {/* Use the helper function here */}
                    </div> {/* Close the div */}
                </div>
            </div>
        </div>
    ));

    const cardItemsMobile = (products || []).map(item => (
        <div className="col" key={item.item_id}>
            <div className="card d-flex flex-column border-1 rounded-4 overflow-hidden card-hover" style={{ width: "10rem", height: "210px" }}>
                <div className="image-wrapper" style={{ flex: "0 0 130px", overflow: "hidden" }}>
                    <button type='button' className='border-0 bg-white w-100 h-100' onClick={() => openModal(item)} >
                        <img
                            src={imageServer + item.item_image}
                            className="card-img-top image-zoom"
                            alt="..."
                            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.2s ease" }}
                        /></button>
                </div>
                <div className="card-body pb-0 d-flex flex-column justify-content-between">
                    <h5 className="card-title text-truncate" style={{ fontSize: "12px" }}>{item.item_name}</h5>
                    <div className='d-flex justify-content-between pt-2'> {/* Added div for flex */}
                        {renderPrice(item, true)} {/* Use the helper function here, with isMobile true */}
                    </div> {/* Close the div */}
                </div>
            </div>
        </div>
    ));


    return <>

        {modal && <Detail />}

        <div className='container mt-5 d-none d-lg-block  mb-5'>
            {/* home page */}
            {page && (
                <>
                    <div className='d-flex align-items-center px-5 gap-3'>
                        <p className='m-0'>أحدث المنتجات</p>
                        <div className="flex-grow-1"><hr className='my-0' /></div>
                        <NavLink to={"./products?category=الكل"} className="btn btn-outline-secondary rounded-5">عرض الكل</NavLink>
                    </div>
                </>
            )}

            {/* products page */}
            {!page && (
                <>
                    <div className='d-flex align-items-center px-5  gap-3'>
                        <p className='m-0'>{category}</p>
                        <div className="flex-grow-1">
                            <hr className='my-0' />
                        </div>
                    </div>
                </>
            )}

            {/* items */}
            <div className="row row-cols-1 row-cols-md-4 g-4 mt-3">  {cardItems} </div>

            {/* home page */}
            {page && (
                <>
                    <div className="mt-4 text-center mb-5">
                        <NavLink to={"./products?category=الكل"} className="btn btn-outline-secondary rounded-5">عرض المزيد</NavLink>
                    </div>
                </>
            )}
        </div>

        {/* mobile */}
        <div className='container mt-5 d-lg-none  mb-5'>
            {/* home page */}
            {page && (
                <>
                    <div className='d-flex align-items-center gap-3'>
                        <p className='m-0'>أحدث المنتجات</p>
                        <div className="flex-grow-1"><hr className='my-0' /></div>
                        <NavLink to={"./products?category=الكل"} className="btn btn-outline-secondary rounded-5">عرض الكل</NavLink>
                    </div>
                </>
            )}

            {/* products page */}
            {!page && (
                <>
                    <div className='d-flex align-items-center gap-3'>
                        <p className='m-0'>{category}</p>
                        <div className="flex-grow-1">
                            <hr className='my-0' />
                        </div>
                    </div>
                </>
            )}

            {/* items */}
            <div className="row row-cols-2 row-cols-md-4 g-4 mt-3">{cardItemsMobile}</div>

            {/* home page */}
            {page && (
                <>
                    <div className="mt-4 text-center">
                        <NavLink to={"./products?category=الكل"} className="btn btn-outline-secondary rounded-5">عرض المزيد</NavLink>
                    </div>
                </>
            )}
        </div>
    </>;
}
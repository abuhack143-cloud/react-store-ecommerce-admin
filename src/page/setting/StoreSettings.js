import { useEffect, useState } from 'react';
import { server, imageServer, authFetch, authFetchMulti } from '../../api/database';
import { FaStore, FaSave, FaImage, FaInfoCircle, FaPhotoVideo, FaTag, FaPhone, FaEnvelope } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
export function StoreSettings() {
  const [form, setForm] = useState({
    e_name: '',
    e_info: '',
    facebook: '',
    instagram: '',
    phone: '',
    email: ''
  });

  const [logo, setLogo] = useState(null);
  const [currentLogo, setCurrentLogo] = useState('');
  const [currentSlides, setCurrentSlides] = useState([]);
  const [loading, setLoading] = useState(false);

  const [extraImageCount, setExtraImageCount] = useState(0);
  const [manualExtraImages, setManualExtraImages] = useState([]);

  useEffect(() => {
    authFetch(`${server}/settings/getStoreInfo.php`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setForm({
            e_name: data.data.e_name,
            e_info: data.data.e_info,
            facebook: data.data.facebook || '',
            instagram: data.data.instagram || '',
            phone: data.data.phone || '',
            email: data.data.email || ''
          });
          setCurrentLogo(data.data.e_logo);
          setCurrentSlides(data.data.slides || []);
        }
      });
  }, []);

  const handleDeleteSlide = async (img) => {
    const res = await authFetch(`${server}/settings/deleteSlide.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: img })
    });
    const result = await res.json();
    if (result.status === "success") {
      setCurrentSlides(currentSlides.filter(slide => slide !== img));
    } else {
      alert("حدث خطأ أثناء الحذف");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("e_name", form.e_name);
    formData.append("e_info", form.e_info);
    formData.append("facebook", form.facebook);
    formData.append("instagram", form.instagram);
    formData.append("phone", form.phone);
    formData.append("email", form.email);
    if (logo) formData.append("e_logo", logo);

   manualExtraImages.forEach(file => {
  if (file instanceof File) {
    formData.append("slides[]", file);
  }
});

    try {
      const res = await authFetchMulti(`${server}/settings/updateStoreInfo.php`, {
        method: 'POST',
        body: formData
      });
      
      const result = await res.json();
  
      if (result.status === 'success') {
            toast.success(`تم تحديث معلومات المتجر`, {
                            position: "bottom-left",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            onClose(){window.location.reload();},
                            onClick(){window.location.reload();}
                        });

        // window.location.reload();
      } else {
         toast.error(`حدث خطأ أثناء التحديث`, {
                            position: "bottom-left",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                        });
      }
    } catch (err) {
         toast.error(`حدث خطأ في الاتصال بالخادم`, {
                            position: "bottom-left",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                        });
    
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-primary"><FaStore className="me-2 text-info" /> إعدادات المتجر</h2>
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

        {/* اسم المتجر */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaTag className="me-2 text-success" /> اسم المتجر</label>
          <input type="text" className="form-control" value={form.e_name} onChange={e => setForm({ ...form, e_name: e.target.value })} required />
        </div>

        {/* معلومات المتجر */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaInfoCircle className="me-2 text-primary" /> معلومات المتجر</label>
          <textarea className="form-control" rows="4" value={form.e_info} onChange={e => setForm({ ...form, e_info: e.target.value })} required></textarea>
        </div>

        {/* رابط فيسبوك */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaTag className="me-2 text-primary" /> رابط فيسبوك (اختياري)</label>
          <input type="url" className="form-control" value={form.facebook} onChange={e => setForm({ ...form, facebook: e.target.value })} placeholder="https://www.facebook.com/yourpage" />
        </div>

        {/* رابط إنستغرام */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaTag className="me-2 text-danger" /> رابط إنستغرام (اختياري)</label>
          <input type="url" className="form-control" value={form.instagram} onChange={e => setForm({ ...form, instagram: e.target.value })} placeholder="https://www.instagram.com/yourpage" />
        </div>

        {/* رقم الهاتف */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaPhone className="me-2 text-success" /> رقم الهاتف (اختياري)</label>
          <input type="text" className="form-control" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+218..." />
        </div>

        {/* البريد الإلكتروني */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaEnvelope className="me-2 text-primary" /> البريد الإلكتروني (اختياري)</label>
          <input type="email" className="form-control" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="example@domain.com" />
        </div>

        {/* شعار المتجر */}
        <div className="mb-3">
          <label className="form-label"><FaImage className="me-2 text-warning" /> شعار المتجر الحالي</label><br />
          {currentLogo && (
            <img src={imageServer + currentLogo} alt="logo" style={{ maxWidth: 150, marginBottom: 10 }} />
          )}
          <input type="file" className="form-control" onChange={e => setLogo(e.target.files[0])} accept="image/*" />
        </div>

        {/* الوسائط الحالية */}
        <div className="mb-3">
          <label className="form-label"><FaPhotoVideo className="me-2 text-secondary" /> الوسائط الحالية (صور/فيديو)</label>
          <div className="d-flex flex-wrap gap-3 mb-2">
            {currentSlides.map((img, i) => {
              const isVideo = /\.(mp4|webm|ogg)$/i.test(img);
              return (
                <div key={i} className="position-relative">
                  {isVideo ? (
                    <video src={imageServer + img} controls style={{ width: 120, height: 'auto', borderRadius: 8 }} />
                  ) : (
                    <img src={imageServer + img} alt={`slide-${i}`} style={{ width: 120, height: 'auto', borderRadius: 8 }} />
                  )}
                  <button type="button" className="btn btn-sm btn-danger position-absolute top-0 start-0" onClick={() => handleDeleteSlide(img)}>×</button>
                </div>
              );
            })}
          </div>
        </div>

        {/* عدد الوسائط الجديدة */}
        <div className="mb-3">
          <label className="form-label text-dark"><FaPhotoVideo className="me-2 text-success" /> عدد الوسائط الجديدة</label>
          <input type="number" className="form-control" min="0" value={extraImageCount} onChange={e => {
            const count = parseInt(e.target.value);
            setExtraImageCount(count >= 0 ? count : 0);
            setManualExtraImages(Array(count).fill(null));
          }} />
        </div>

        {/* تحميل الوسائط الجديدة */}
        {extraImageCount > 0 && (
          <div className="mb-3">
            <label className="form-label"><FaImage className="me-2 text-info" /> اختر الوسائط الجديدة (صور/فيديوهات)</label>
            <div className="row g-2">
              {Array.from({ length: extraImageCount }).map((_, i) => (
                <div className="col-md-3" key={i}>
                  <input type="file" className="form-control" accept="image/*,video/*" onChange={e => {
                    const files = [...manualExtraImages];
                    files[i] = e.target.files[0];
                    setManualExtraImages(files);
                  }} />
                </div>
              ))}
            </div>
          </div>
        )}

        <button className="btn btn-success" disabled={loading}>
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
          ) : (
            <FaSave className="me-1" />
          )}
          {loading ? "جارٍ الحفظ..." : "حفظ التغييرات"}
        </button>
      </form>
         <ToastContainer />
    </div>
  );
}

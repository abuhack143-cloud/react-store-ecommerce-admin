import { useEffect, useState } from 'react';
import { authFetch, server } from '../../api/database';

export function DeliverySettings() {
  const [cities, setCities] = useState([]);
  const [streets, setStreets] = useState({});


  useEffect(() => {
    authFetch(`${server}/delivery/getCities.php`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setCities(data.data);
        }
      });
  }, []);

  const handleCityPriceChange = (id, price) => {
    setCities(prev =>
      prev.map(city =>
        city.City_id === id ? { ...city, City_price: price } : city
      )
    );
  };

  const loadStreets = async (cityId) => {
    if (!streets[cityId]) {
      const res = await authFetch(`${server}/delivery/getStreets.php`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city_id: cityId })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setStreets(prev => ({ ...prev, [cityId]: data.data }));
      }
    }
  };

  const handleStreetPriceChange = (cityId, streetId, newPrice) => {
    setStreets(prev => ({
      ...prev,
      [cityId]: prev[cityId].map(street =>
        street.street_id === streetId
          ? { ...street, street_price: newPrice }
          : street
      )
    }));
  };

  const handleSave = async () => {
    const res = await authFetch(`${server}/delivery/updateDeliveryPrices.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cities,
        streets
      })
    });

    const result = await res.json();
    alert(result.message);
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4 fw-bold">إعدادات التوصيل</h3>

      {cities.map(city => (
        <div key={city.City_id} className="card mb-3 p-3">
          <h5>{city.City_name}</h5>
          {["بنغازي", "طرابلس"].includes(city.City_name) ? (
            <>
              <button
                className="btn btn-outline-secondary btn-sm mb-2"
                onClick={() => loadStreets(city.City_id)}
              >
                تحميل الشوارع
              </button>
              {streets[city.City_id] && streets[city.City_id].map(street => (
                <div key={street.street_id} className="mb-2">
                  <label>{street.street_name}</label>
                  <input
                    type="number"
                    value={street.street_price}
                    onChange={(e) =>
                      handleStreetPriceChange(city.City_id, street.street_id, e.target.value)
                    }
                    className="form-control form-control-sm"
                  />
                </div>
              ))}
            </>
          ) : (
            <>
              <label>سعر التوصيل:</label>
              <input
                type="number"
                value={city.City_price}
                onChange={(e) => handleCityPriceChange(city.City_id, e.target.value)}
                className="form-control form-control-sm"
              />
            </>
          )}
        </div>
      ))}

      <button className="btn btn-success mt-3" onClick={handleSave}>
        حفظ التغييرات
      </button>
    </div>
  );
}

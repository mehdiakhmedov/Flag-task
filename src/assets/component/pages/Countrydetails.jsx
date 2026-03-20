import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Countrydetails = () => {
  const { id } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    setLoading(true);

    axios.get(`https://restcountries.com/v3.1/alpha/${id}`)
      .then(res => {
        setCountry(res.data[0]);
        setLoading(false);
      })
      .catch(err => {
        console.error("Xəta:", err);
        setCountry(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 className="text-center mt-10">Məlumatlar gətirilir...</h2>;
  if (!country) return <h2 className="text-center mt-10">Ölkə tapılmadı.</h2>;

  return (
    <div className="container mx-auto p-8 text-center">
      <button onClick={() => navigate(-1)} className="mb-6 px-4 py-2 border-2 border-black font-bold">
        ← GERİ QAYIT
      </button>

      <div className="flex flex-col items-center">
        <img src={country.flags?.png} className="w-80 border-2 border-black mb-6" alt="flag" />
        <h1 className="text-4xl font-bold">Official name: {country.name?.official}</h1>


        <div className="my-6">
          <a href={country.maps?.googleMaps} target="_blank" rel="noreferrer" className="no-underline">
            <div className="text-5xl cursor-pointer hover:scale-110 transition-transform">📍</div>
            <p className="font-bold text-black border-b-2 border-black inline-block">Google Maps-də bax</p>
          </a>
        </div>

        <div className="mt-4">
          <h3 className="text-2xl font-bold mb-4">Borders</h3>
          <div className="flex gap-3 justify-center flex-wrap">
            {country.borders?.map(border => (
              <Link
                to={`/country/${border}`}
                key={border}
                className="px-4 py-2 border-2 border-black font-semibold hover:bg-black hover:text-white transition-all text-black no-underline"
              >
                {border}
              </Link>
            )) || "Sərhədi yoxdur"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Countrydetails;
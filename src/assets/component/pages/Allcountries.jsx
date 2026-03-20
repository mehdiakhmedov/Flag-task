import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Allcountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('https://restcountries.com/v3.1/all?fields=name,flags,cca3,population')
      .then(res => {
        setCountries(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="text-center mt-10">Yüklənir...</h2>;

  return (
    <div className='container mx-auto px-4 mt-5'>
      <div className='flex flex-wrap justify-center gap-6'>
        {countries.map((country) => (
          <Link to={`/country/${country.cca3}`} key={country.cca3} className='w-72 border-2 border-black p-4 bg-white'>
            <img src={country.flags?.png} alt={country.name?.common} className="w-full h-40 object-cover border-b-2 border-black mb-2" />
            <h2 className="font-bold">{country.name?.common}</h2>
            <p>Population: {country.population?.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Allcountries;
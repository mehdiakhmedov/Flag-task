import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Africa = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    axios.get('https://restcountries.com/v3.1/region/africa?fields=name,capital,flags,region,unMember,cca3,borders,population,maps')
      .then(res => {
        setCountries(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Xəta:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="text-center mt-10 text-2xl font-bold">Afrika ölkələri yüklənir...</h2>;

  return (
    <div className='container mx-auto px-4 mt-5'>

      <div className='flex flex-wrap justify-center gap-6'>
        {countries.map((country) => (
          <Link 
            to={`/country/${country.cca3}`} 
            key={country.cca3} 
            className='w-72 border-2 border-black flex flex-col items-center cursor-pointer p-4 hover:shadow-lg transition-all no-underline text-black bg-white'
          >
            <div className="w-full h-40 overflow-hidden border-b-2 border-black mb-3">
              <img 
                src={country.flags?.png} 
                alt={country.name?.common} 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center">
              <h2 className="font-bold text-xl">{country.name?.common}</h2>
              <p className="mt-2 text-gray-700">
                Population: 
                <span className="font-semibold ml-1">
                  {country.population?.toLocaleString()}
                </span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};


export default Africa;
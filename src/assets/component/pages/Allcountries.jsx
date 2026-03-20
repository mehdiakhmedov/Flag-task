import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Allcountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    axios.get('https://restcountries.com/v3.1/all?fields=name,flags,cca3,population')
      .then(res => {
     
        const sortedData = res.data.sort((a, b) => 
          a.name.common.localeCompare(b.name.common)
        );
        setCountries(sortedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Məlumat gətirilərkən xəta yarandı:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <h2 className="text-2xl font-bold animate-pulse">Ölkələr yüklənir...</h2>
    </div>
  );

  return (
    <div className='container mx-auto px-4 mt-8'>

      
      <div className='flex flex-wrap justify-center gap-8'>
        {countries.map((country) => (
          <Link 
            to={`/country/${country.cca3}`} 
            key={country.cca3} 
            className='w-72 border-2 border-black flex flex-col items-center p-0 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all no-underline text-black bg-white group'
          >
      
            <div className="w-full h-44 overflow-hidden border-b-2 border-black">
              <img 
                src={country.flags?.png} 
                alt={country.name?.common} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
              />
            </div>

      
            <div className="p-5 text-center w-full">
              <h2 className="font-bold text-xl mb-2 group-hover:text-blue-600 transition-colors">
                {country.name?.common}
              </h2>
              <p className="text-gray-600 font-medium">
                Population: <span className="text-black font-bold">{country.population?.toLocaleString()}</span>
              </p>
              <div className="mt-4 inline-block px-4 py-1 border border-black text-sm font-bold group-hover:bg-black group-hover:text-white transition-colors">
                DETAILS →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Allcountries;
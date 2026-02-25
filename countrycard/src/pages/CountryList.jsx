import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";

const CountryList = () => {
  const [countryDatas, setCountryDatas] = useState([]);
  const [isLoading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,cca3")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setCountryDatas(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Countries</h1>
      <div className="cart-container grid grid-cols-4 gap-6">
        {countryDatas.map((country) => {
          return (
            <Link
              key={country.cca3}
              to={`/country/${country.cca3}`}
              className="p-4 border rounded-xl shadow-md"
            >
             
              <img
                className="w-full h-32 object-contain"
                src={country.flags.svg}
                alt={country.name.common}
              />
              <h2>{country.name.common}</h2>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CountryList;

import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import Loading from "../components/Loading";
import {useParams} from 'react-router-dom'

const CountryDetails = () => {
  const {name} = useParams()
  const [countryData, setCountryData] = useState(null);
  const [isLoading, setLoading] = useState(true);
useEffect(() => {
  fetch(
    `https://restcountries.com/v3.1/alpha/${name}?fields=name,capital,region,population,flags`
  )
    .then((res) => res.json())
    .then((data) => {
      console.log("API DATA:", data);
      setCountryData(data);
    })
    .finally(() => setLoading(false));
}, [name]);
    if (isLoading) {
    return <Loading/>
  }
  if (!countryData) return <p>No country data</p>;


  return <div className="p-4 border rounded-xl shadow-md">
    <h2>{countryData.name.common}</h2>
    <img className="w-full h-32 object-contain" src={countryData.flags.svg} alt={countryData.name.common} />
    <p>
        <b>Capital</b>: {countryData?.capital?.[0]}
    </p>
    <p>
        <b>Region</b>: {countryData?.region}
    </p>

    <p>
        <b>Population</b>: {countryData?.population}
    </p>
  </div>;
};

export default CountryDetails;

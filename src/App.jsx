import './App.css';
import bannerImage from './assets/world_map.png'
import axios from 'axios';
import {useState} from 'react';
import regionColour from './helpers/regioncolours.js';

function App() {
    const [countries, setCountries] = useState([])

    async function fetchCountries() {
        try {
            const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,population,region,flags');
            const countryNames = response.data.map(country => ({
                name: country.name.common,
                population: country.population,
                region: country.region,
                flag: country.flags.svg,
                alt: country.flags.alt,
            }));
            countryNames.sort((a, b) => a.population - b.population);
            console.log(countryNames);
            setCountries(countryNames);
        } catch
            (error) {
            console.error(error);
        }
    }

    return (
        <>
            <img className='world-map' src={bannerImage} alt='World Map'/>
            <div className='show-button'>
                {countries.length === 0 ? <button type='button' onClick={fetchCountries}>Voor alle landen klik hier</button> :
                    <h1>World Regions</h1>}
            </div>
            <ul className='country-list'>
                {countries.map((country, index) => (
                    <li key={index}>
                        <div className='flag-and-name'>
                            <img src={country.flag} alt={country.alt}/>
                            <h3 className={`country ${regionColour(country.region)}`}>{country.name}</h3>
                        </div>
                        <p>has a population of {country.population} people</p>
                    </li>
                ))}
            </ul>
        </>
    )

}

export default App


import './App.css'
import {geocodingApi,weatherApi,API_KEY} from "./services/api.js"
import { useEffect, useState } from 'react';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('London');
  

    const fetchWeatherData = async (cityName) => {
      try {
        // Fetch geocoding data to get latitude and longitude
        const geoResponse = await geocodingApi.get('direct', {
          params: {
            q: city,
            limit: 1,
            appid: API_KEY
          }
        });
        
        if (geoResponse.data.length === 0) {
          console.error('Location not found');
          return;
        }
        //console.log(geoResponse.data);

        const { lat, lon } = geoResponse.data[0];
        // Fetch weather data using the obtained latitude and longitude
      
          const weatherResponse = await weatherApi.get('weather', {
            params: {
              lat,
              lon,
              appid: API_KEY,
              units: 'metric' // Use 'imperial' for Fahrenheit
            }
          });
          setWeatherData(weatherResponse.data);
          console.log(weatherResponse.data);
        }catch(e) {
          console.error('Error fetching geocoding data:', e);
        }
      
      }

      useEffect(() => {
        fetchWeatherData(city);
      },[city]);
  


  return (
    <>
     <h1> Tempo </h1>
     <div>
      <p> Cidade: {city}</p>
      <p> Temperatura:{weatherData.main.temp} </p>
      <p> Clima: {weatherData.weather[0].description} </p>
      <p> Humidade: {weatherData.main.humidity} </p>
      <p> Velocidade do Vento: {weatherData.wind.speed} </p>
      </div>
    </>
  )
}

export default App

const axios = require('axios');
const config = require('../config/config');

const fetchWeatherData = async (city) => {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&key=${config.WEATHER_API_KEY}&contentType=json`;
  
  const response = await axios.get(url);
  const rawData = response.data;
  const current = rawData.currentConditions;

  return {
    city: rawData.address,
    temperature: current.temp,
    condition: current.conditions,
    humidity: current.humidity,
    windSpeed: current.windspeed,
    description: rawData.description
  };
};

module.exports = { fetchWeatherData };
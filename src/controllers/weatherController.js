const weatherService = require('../services/weatherService');

const getWeather = async (req, res) => {
  try {
    const { city } = req.params;
    const weatherData = await weatherService.fetchWeatherData(city);
    res.status(200).json(weatherData);
  } catch (error) {
    console.error("[ERROR WEATHER SERVICE]:", error.message);
    res.status(500).json({
      error: true,
      message: "Gagal mengambil data cuaca dari provider eksternal"
    });
  }
};

module.exports = { getWeather };
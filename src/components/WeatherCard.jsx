const WeatherCard = ({ weather }) => {
  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  return (
    <div className="card">
      <h2>{weather.name}</h2>
      <img src={iconUrl} alt="weather icon" />
      <p>{weather.weather[0].main}</p>
      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} km/h</p>
    </div>
  );
};

export default WeatherCard;

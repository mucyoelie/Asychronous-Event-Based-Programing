async function getCountryWeather(countryName) {
  try {
    const countryRes = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );

    if (!countryRes.ok) throw new Error("Country not found!");

    const countryData = await countryRes.json();
    const country = countryData[0];
    const name = country.name.common;
    const capital = country.capital[0];
    const [lat, lon] = country.capitalInfo.latlng;

    console.log(`Country: ${name}`);
    console.log(`Capital: ${capital}`);
    console.log(`Coordinates: ${lat}, ${lon}`);
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    );

    if (!weatherRes.ok) throw new Error("Weather data not available!");

    const weatherData = await weatherRes.json();
    const temperature = weatherData.current_weather.temperature;
    console.log(`Current Temperature in ${capital}: ${temperature}°C`);
  } catch (error) {
    console.error("Error:", error.message);
  }
}
getCountryWeather("France");

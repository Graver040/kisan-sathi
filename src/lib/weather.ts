export interface WeatherData {
  current: {
    temp: number;
    humidity: number;
    windSpeed: number;
    condition: string;
    rainChance: number;
    weatherCode: number;
  };
  forecast: {
    day: string;
    high: number;
    low: number;
    condition: string;
    rain: number;
    weatherCode: number;
  }[];
}

const parseWeatherCode = (code: number): string => {
  // WMO Weather interpretation codes (WW)
  if (code === 0) return 'sunny';
  if (code >= 1 && code <= 3) return 'cloudy';
  if (code >= 45 && code <= 48) return 'cloudy'; // Fog
  if (code >= 51 && code <= 67) return 'rainy'; // Drizzle/Rain
  if (code >= 71 && code <= 77) return 'snow';
  if (code >= 80 && code <= 82) return 'rainy'; // Rain showers
  if (code >= 95 && code <= 99) return 'storm'; // Thunderstorm
  return 'sunny';
};

const getConditionString = (code: number): string => {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 67) return 'Rainy';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Clear';
};

export async function fetchCoordinates(district: string, state: string): Promise<{ lat: number; lon: number } | null> {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(district)}&count=1&language=en&format=json`
    );
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return {
        lat: data.results[0].latitude,
        lon: data.results[0].longitude,
      };
    }
    // Fallback to Pune coordinates if not found
    return { lat: 18.5204, lon: 73.8567 };
  } catch (error) {
    console.error('Error fetching coordinates:', error);
    return { lat: 18.5204, lon: 73.8567 };
  }
}

export async function fetchWeather(lat: number, lon: number): Promise<WeatherData | null> {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
    );
    const data = await response.json();

    const current = data.current;
    const daily = data.daily;

    const forecast = daily.time.map((timeStr: string, index: number) => {
      const date = new Date(timeStr);
      const isToday = index === 0;
      const dayName = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
      
      return {
        day: dayName,
        high: Math.round(daily.temperature_2m_max[index]),
        low: Math.round(daily.temperature_2m_min[index]),
        condition: parseWeatherCode(daily.weather_code[index]),
        rain: daily.precipitation_probability_max[index],
        weatherCode: daily.weather_code[index]
      };
    });

    return {
      current: {
        temp: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        condition: getConditionString(current.weather_code),
        rainChance: current.precipitation_probability || 0,
        weatherCode: current.weather_code
      },
      forecast: forecast
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
}

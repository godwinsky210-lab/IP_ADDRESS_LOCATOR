"use client";

import { useActionState, useEffect } from "react";
import { getWeather } from "@/services/weather";

export default function WeatherForm({ onWeatherData }) {
  const [state, action, pending] = useActionState(
    async (_prevState, formData) => {
      const result = await getWeather(formData);
      return result;
    },
    null,
  );

  useEffect(() => {
    if (state) onWeatherData?.(state);
  }, [state, onWeatherData]);

  return (
    <div className="flex flex-col items-center gap-6">
      <form action={action} className="flex gap-3 w-full max-w-sm">
        <input type="text" name="city" id="city" placeholder="Enter city name" />
        <button type="submit" disabled={pending}>
          {pending ? "Loading..." : "Get Weather"}
        </button>
      </form>

      {state && (
        <div className="w-full">
          <h2 className="weather-city">{state.name}, {state.country}</h2>
          <p className="weather-desc">{state.description}</p>
          <div className="weather-grid">
            <p>Temperature <span>{state.temp}°C</span></p>
            <p>Feels like <span>{state.feels_like}°C</span></p>
            <p>Min temp <span>{state.temp_min}°C</span></p>
            <p>Max temp <span>{state.temp_max}°C</span></p>
            <p>Pressure <span>{state.pressure} hPa</span></p>
            <p>Humidity <span>{state.humidity}%</span></p>
            <p>Sea level <span>{state.sea_level} hPa</span></p>
            <p>Ground level <span>{state.grnd_level} hPa</span></p>
            <p>Wind speed <span>{state.speed} m/s</span></p>
            <p>Wind direction <span>{state.deg}°</span></p>
            <p>Cloudiness <span>{state.all}%</span></p>
            <p>Visibility <span>N/A</span></p>
            <p>Latitude <span>{state.lat}</span></p>
            <p>Longitude <span>{state.lon}</span></p>
            <p>Timezone <span>{state.timezone}</span></p>
            <p>Weather ID <span>{state.weatherId}</span></p>
          </div>
        </div>
      )}
    </div>
  );
}

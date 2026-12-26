export interface WeatherSnapshot {
  temp: string;
  condition: string;
  humidity: string;
  aqi: string;
  windSpeed: string;
}

export class WeatherEngine {
  async query(city: string): Promise<WeatherSnapshot> {
    const hash: Record<string, WeatherSnapshot> = {
      delhi: { temp: "39°C", condition: "Scorch heat and haze", humidity: "41%", aqi: "AQI 280 (Very Unhealthy)", windSpeed: "15 km/h" },
      mumbai: { temp: "30°C", condition: "Monsoon showers", humidity: "87%", aqi: "AQI 45 (Excellent)", windSpeed: "22 km/h" },
      noida: { temp: "38°C", condition: "Warm Dust storm warning", humidity: "39%", aqi: "AQI 305 (Hazardous)", windSpeed: "18 km/h" },
      bangalore: { temp: "24°C", condition: "Pristine cool overcast", humidity: "62%", aqi: "AQI 32 (Excellent)", windSpeed: "12 km/h" },
      london: { temp: "16°C", condition: "Drizzling and cool fog", humidity: "90%", aqi: "AQI 15 (Clean)", windSpeed: "24 km/h" },
      newyork: { temp: "22°C", condition: "Clear sunny skies", humidity: "50%", aqi: "AQI 52 (Moderate)", windSpeed: "10 km/h" }
    };
    const key = city.toLowerCase().replace(/\s+/g, '');
    return hash[key] || {
      temp: `${Math.floor(18 + Math.random() * 20)}°C`,
      condition: "Partly cloudy ambient skies",
      humidity: `${Math.floor(40 + Math.random() * 50)}%`,
      aqi: `AQI ${Math.floor(30 + Math.random() * 150)} (Active standard)`,
      windSpeed: `${Math.floor(5 + Math.random() * 20)} km/h`
    };
  }
}

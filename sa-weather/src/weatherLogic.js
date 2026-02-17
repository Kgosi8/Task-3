// pulled these from openweathermap docs, keeping for reference
// const API_KEY = "MY SECRET_KEY";
// const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// SA city weather data — temps in celsius, wind in km/h
export const SA_WEATHER = {
  "johannesburg": {
    city: "Johannesburg",
    province: "Gauteng",
    temp: 24,
    feelsLike: 22,
    high: 27,
    low: 14,
    condition: "partly cloudy",
    humidity: 45,
    wind: 16,
    visibility: 15,
    uv: 7,
    icon: "⛅",
    forecast: [
      { day: "Wed", icon: "🌦️", high: 22, low: 13 },
      { day: "Thu", icon: "⛈️", high: 19, low: 12 },
      { day: "Fri", icon: "☀️", high: 25, low: 14 },
      { day: "Sat", icon: "☀️", high: 28, low: 15 },
      { day: "Sun", icon: "⛅", high: 26, low: 14 },
    ],
  },
  "cape town": {
    city: "Cape Town",
    province: "Western Cape",
    temp: 19,
    feelsLike: 16,
    high: 22,
    low: 13,
    condition: "clear sky",
    humidity: 58,
    wind: 28,
    visibility: 20,
    uv: 6,
    icon: "🌤️",
    forecast: [
      { day: "Wed", icon: "🌧️", high: 17, low: 12 },
      { day: "Thu", icon: "⛅", high: 18, low: 11 },
      { day: "Fri", icon: "☀️", high: 21, low: 13 },
      { day: "Sat", icon: "☀️", high: 23, low: 14 },
      { day: "Sun", icon: "🌤️", high: 22, low: 13 },
    ],
  },
  "durban": {
    city: "Durban",
    province: "KwaZulu-Natal",
    temp: 29,
    feelsLike: 33,
    high: 31,
    low: 22,
    condition: "humid & hazy",
    humidity: 82,
    wind: 12,
    visibility: 10,
    uv: 8,
    icon: "🌞",
    forecast: [
      { day: "Wed", icon: "⛈️", high: 27, low: 21 },
      { day: "Thu", icon: "🌦️", high: 28, low: 22 },
      { day: "Fri", icon: "⛅", high: 29, low: 22 },
      { day: "Sat", icon: "🌞", high: 32, low: 23 },
      { day: "Sun", icon: "☀️", high: 31, low: 22 },
    ],
  },
  "pretoria": {
    city: "Pretoria",
    province: "Gauteng",
    temp: 26,
    feelsLike: 24,
    high: 29,
    low: 16,
    condition: "sunny with clouds",
    humidity: 40,
    wind: 14,
    visibility: 18,
    uv: 8,
    icon: "☀️",
    forecast: [
      { day: "Wed", icon: "🌦️", high: 23, low: 14 },
      { day: "Thu", icon: "⛈️", high: 21, low: 13 },
      { day: "Fri", icon: "☀️", high: 27, low: 15 },
      { day: "Sat", icon: "☀️", high: 30, low: 16 },
      { day: "Sun", icon: "⛅", high: 27, low: 15 },
    ],
  },
  "port elizabeth": {
    city: "Port Elizabeth",
    province: "Eastern Cape",
    temp: 21,
    feelsLike: 18,
    high: 23,
    low: 14,
    condition: "light breeze",
    humidity: 62,
    wind: 32,
    visibility: 16,
    uv: 5,
    icon: "🌬️",
    forecast: [
      { day: "Wed", icon: "🌧️", high: 19, low: 13 },
      { day: "Thu", icon: "⛅", high: 20, low: 13 },
      { day: "Fri", icon: "🌤️", high: 22, low: 14 },
      { day: "Sat", icon: "☀️", high: 24, low: 15 },
      { day: "Sun", icon: "⛅", high: 22, low: 14 },
    ],
  },
  "bloemfontein": {
    city: "Bloemfontein",
    province: "Free State",
    temp: 22,
    feelsLike: 20,
    high: 26,
    low: 9,
    condition: "clear sky",
    humidity: 30,
    wind: 20,
    visibility: 22,
    uv: 9,
    icon: "☀️",
    forecast: [
      { day: "Wed", icon: "⛅", high: 23, low: 8  },
      { day: "Thu", icon: "🌦️", high: 20, low: 7  },
      { day: "Fri", icon: "☀️", high: 25, low: 9  },
      { day: "Sat", icon: "☀️", high: 28, low: 10 },
      { day: "Sun", icon: "🌤️", high: 26, low: 9  },
    ],
  },
  "east london": {
    city: "East London",
    province: "Eastern Cape",
    temp: 23,
    feelsLike: 21,
    high: 25,
    low: 16,
    condition: "partly cloudy",
    humidity: 68,
    wind: 22,
    visibility: 14,
    uv: 6,
    icon: "⛅",
    forecast: [
      { day: "Wed", icon: "🌧️", high: 21, low: 15 },
      { day: "Thu", icon: "🌦️", high: 22, low: 15 },
      { day: "Fri", icon: "⛅", high: 23, low: 16 },
      { day: "Sat", icon: "☀️", high: 26, low: 17 },
      { day: "Sun", icon: "🌤️", high: 25, low: 16 },
    ],
  },
  "polokwane": {
    city: "Polokwane",
    province: "Limpopo",
    temp: 28,
    feelsLike: 27,
    high: 31,
    low: 18,
    condition: "hot & sunny",
    humidity: 35,
    wind: 10,
    visibility: 20,
    uv: 10,
    icon: "🌞",
    forecast: [
      { day: "Wed", icon: "⛈️", high: 25, low: 17 },
      { day: "Thu", icon: "🌦️", high: 26, low: 17 },
      { day: "Fri", icon: "☀️", high: 29, low: 18 },
      { day: "Sat", icon: "🌞", high: 33, low: 19 },
      { day: "Sun", icon: "☀️", high: 31, low: 18 },
    ],
  },
  "nelspruit": {
    city: "Nelspruit",
    province: "Mpumalanga",
    temp: 30,
    feelsLike: 34,
    high: 33,
    low: 20,
    condition: "thunderstorm likely",
    humidity: 78,
    wind: 8,
    visibility: 8,
    uv: 7,
    icon: "⛈️",
    forecast: [
      { day: "Wed", icon: "⛈️", high: 28, low: 19 },
      { day: "Thu", icon: "🌧️", high: 26, low: 18 },
      { day: "Fri", icon: "🌦️", high: 29, low: 19 },
      { day: "Sat", icon: "⛅", high: 31, low: 20 },
      { day: "Sun", icon: "🌞", high: 33, low: 21 },
    ],
  },
  "kimberley": {
    city: "Kimberley",
    province: "Northern Cape",
    temp: 25,
    feelsLike: 23,
    high: 29,
    low: 11,
    condition: "dry & sunny",
    humidity: 25,
    wind: 18,
    visibility: 25,
    uv: 9,
    icon: "☀️",
    forecast: [
      { day: "Wed", icon: "☀️", high: 27, low: 10 },
      { day: "Thu", icon: "🌤️", high: 26, low: 9  },
      { day: "Fri", icon: "☀️", high: 28, low: 11 },
      { day: "Sat", icon: "☀️", high: 31, low: 12 },
      { day: "Sun", icon: "⛅", high: 29, low: 11 },
    ],
  },
};

export function getWeatherData(cityName) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const key = cityName.toLowerCase().trim();
      const result = SA_WEATHER[key];
      if (result) {
        resolve(result);
      } else {
        reject(new Error("Eish, that city isn't in our database. Try Johannesburg, Cape Town, Durban..."));
      }
    }, 800);
  });
}

export function celsiusToFahrenheit(c) {
  return Math.round((c * 9) / 5 + 32);
}

export function formatTemp(celsius, useFahrenheit) {
  if (useFahrenheit) return celsiusToFahrenheit(celsius);
  return celsius;
}

export function getTimeAndDate() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-ZA", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Johannesburg",
  });
  const date = now.toLocaleDateString("en-ZA", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Africa/Johannesburg",
  });
  return { time, date };
}

export const QUICK_CITIES = ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Bloemfontein"];

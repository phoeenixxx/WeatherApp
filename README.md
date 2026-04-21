# 🌤️ SkyCast Ultra Premium - Advanced Weather Web Application

SkyCast is a premium, ultra-modern, and fully automated weather application. The project features a sleek Glassmorphism design, live Canvas-based animations, and a 100% Georgian localized interface. The app utilizes the OpenWeatherMap API alongside custom algorithms to deliver highly accurate meteorological data.

![SkyCast Preview](https://via.placeholder.com/1200x600.png?text=SkyCast+Weather+App) 

## ✨ Key Features

- **🧠 Smart Search Engine:** Supports city searches using both Georgian and English alphabets. A built-in transliteration and Geocoding API algorithm ensures flawless location matching (e.g., "თბილისი", "qutaisi", "london").
- **🇬🇪 Full Georgian Localization:** Dates, days of the week, and weather conditions (e.g., "მოწმენდილი ცა", "მსუბუქი წვიმა") are automatically translated using a combination of a custom dictionary and API language parameters.
- **🎨 Dynamic Canvas Animations:** Backgrounds and visual effects (rain, snow, stars, floating clouds, bokeh) seamlessly adapt in real-time based on current weather conditions and wind speed.
- **🕒 24-Hour Continuous Forecast:** A custom mathematical interpolation algorithm bridges the gaps in the API's 3-hour data, generating a smooth, hour-by-hour temperature timeline.
- **📅 5-Day Forecast:** Displays accurate daily minimum and maximum temperatures for the upcoming 5 days.
- **🌞 Astronomical Metrics:** Calculates exact sunrise/sunset times and features a precise moon phase algorithm (Full Moon, New Moon, Crescent, etc.).
- **💎 Glassmorphism UI:** Delivers a modern frosted-glass aesthetic with smooth CSS transitions and elegant Lucide icons.

## 🛠️ Tech Stack

This project is built entirely on "Vanilla" web technologies, avoiding the overhead of heavy JavaScript frameworks.

- **HTML5:** Clean, semantic structure.
- **Tailwind CSS (via CDN):** Rapid, utility-first styling for a fully responsive design.
- **Vanilla JavaScript (ES6+):**
  - Asynchronous data fetching using the `fetch` API.
  - Advanced HTML5 `<canvas>` rendering for physics-based particle animations.
  - Data interpolation and efficient DOM manipulation.
- **Lucide Icons (via CDN):** Beautiful, open-source vector icons.
- **External API:** [OpenWeatherMap](https://openweathermap.org/) (Geocoding API, Current Weather Data, and 5-Day/3-Hour Forecast).

## 📁 File Structure

```text
WeatherApp/
│
├── index.html          # Main HTML structure and UI containers
├── style.css           # Custom CSS for animations and specific gradients
├── script.js           # Core logic (API handling, search algorithm, Canvas engine)
└── README.md           # Project documentation
# 🌤️ SkyCast Ultra Premium - Advanced Weather Web Application

SkyCast is a premium, ultra-modern weather application that offers users a highly realistic and interactive experience. The project stands out with its sleek Glassmorphism design, live Canvas-based weather animations, and a fully responsive interface. The application integrates the OpenWeatherMap API to fetch and display accurate, real-time meteorological data.

![SkyCast Preview](https://via.placeholder.com/1200x600.png?text=SkyCast+Weather+App) ## ✨ Key Features

- **🌍 Smart Search Engine:** Seamlessly handles queries with a built-in transliteration algorithm, supporting both local and international city names (e.g., "თბილისი", "ქუთაისი", "qutaisi").
- **🎨 Dynamic Backgrounds & Canvas Animations:** Background gradients and particle effects (rain, snow, stars, floating clouds, bokeh) adapt in real-time based on the current weather conditions and wind speed.
- **📊 Comprehensive Metrics:** Displays current temperature, "Feels Like" temperature, wind speed, humidity percentage, visibility, and atmospheric pressure.
- **🕒 Hourly & 5-Day Forecasts:** Accurate, scrolling timeline for the next 24 hours and a structured 5-day forecast complete with dynamic visual icons.
- **🌞 Astronomical Data:** Calculates and displays exact sunrise and sunset times, alongside a custom algorithm that determines the current Moon phase (New Moon, Crescent, Full Moon, etc.).
- **💎 Glassmorphism UI:** Features modern frosted-glass effects, ultra-smooth CSS transitions, and elegant typography paired with Lucide Icons.

## 🛠️ Tech Stack

This project is built using strictly "Vanilla" web technologies, ensuring optimal performance without the overhead of heavy JavaScript frameworks.

- **HTML5:** Semantic architecture and structure.
- **Tailwind CSS (via CDN):** Rapid, utility-first styling for a perfectly responsive and modern layout.
- **Vanilla JavaScript (ES6+):**
  - Asynchronous data fetching using the `fetch` API.
  - Advanced HTML5 `<canvas>` rendering for complex, physics-based particle animations.
  - Efficient DOM manipulation.
- **Lucide Icons (via CDN):** Beautiful, consistent, open-source vector icons.
- **External API:** [OpenWeatherMap](https://openweathermap.org/) (Current Weather Data & 5-Day / 3-Hour Forecast endpoints).

## 📁 File Structure

The codebase strictly follows the "Single Responsibility" principle for high readability and easy maintenance:

```text
skycast-weather-app/
│
├── index.html          # Main application structure, layout, and UI components
├── style.css           # Custom CSS for keyframe animations, scrollbar hiding, and gradients
├── script.js           # Core application logic (API requests, UI updates, Canvas engine)
└── README.md           # Project documentation
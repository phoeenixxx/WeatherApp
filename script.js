const API_KEY = "5643bbe2c595ca2c8c3e37ee4077222e";

const input = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const backBtn = document.getElementById('back-btn');
const overlay = document.getElementById('search-overlay');
const dashboard = document.getElementById('dashboard');
const errorMsg = document.getElementById('error-msg');

lucide.createIcons();

const kaDays = ["კვირა", "ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი"];
const kaMonths = ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"];

const kaWeatherDesc = {
    "clear sky": "მოწმენდილი ცა", "few clouds": "მცირე ღრუბლიანობა", "scattered clouds": "გაფანტული ღრუბლები",
    "broken clouds": "ღრუბლიანი", "overcast clouds": "მოღრუბლული", "light rain": "მსუბუქი წვიმა",
    "moderate rain": "ზომიერი წვიმა", "heavy intensity rain": "ძლიერი წვიმა", "very heavy rain": "თავსხმა წვიმა",
    "extreme rain": "ექსტრემალური წვიმა", "freezing rain": "გაყინული წვიმა", "light intensity shower rain": "მსუბუქი თავსხმა",
    "shower rain": "თავსხმა წვიმა", "heavy intensity shower rain": "ძლიერი თავსხმა", "light snow": "მსუბუქი თოვლი",
    "snow": "თოვლი", "heavy snow": "ძლიერი თოვლი", "sleet": "თოვლჭყაპი", "light shower sleet": "მსუბუქი თოვლჭყაპი",
    "shower sleet": "თავსხმა თოვლჭყაპი", "light rain and snow": "მსუბუქი წვიმა და თოვლი", "rain and snow": "წვიმა და თოვლი",
    "light shower snow": "მსუბუქი თოვლის ჭყაპი", "shower snow": "თოვლის ჭყაპი", "heavy shower snow": "ძლიერი თოვლის ჭყაპი",
    "mist": "ნისლი", "smoke": "კვამლი", "haze": "ბურუსი", "sand/ dust whirls": "მტვრის მორევები", "fog": "ნისლი",
    "sand": "ქვიშა", "dust": "მტვერი", "volcanic ash": "ვულკანური ფერფლი", "squalls": "შკვალი", "tornado": "ტორნადო",
    "thunderstorm with light rain": "ჭექა-ქუხილი მსუბუქი წვიმით", "thunderstorm with rain": "ჭექა-ქუხილი წვიმით",
    "thunderstorm with heavy rain": "ჭექა-ქუხილი ძლიერი წვიმით", "light thunderstorm": "მსუბუქი ჭექა-ქუხილი",
    "thunderstorm": "ჭექა-ქუხილი", "heavy thunderstorm": "ძლიერი ჭექა-ქუხილი", "ragged thunderstorm": "არათანაბარი ჭექა-ქუხილი",
    "thunderstorm with light drizzle": "ჭექა-ქუხილი მსუბუქი ჟინჟღლით", "thunderstorm with drizzle": "ჭექა-ქუხილი ჟინჟღლით",
    "thunderstorm with heavy drizzle": "ჭექა-ქუხილი ძლიერი ჟინჟღლით", "light intensity drizzle": "მსუბუქი ჟინჟღლი",
    "drizzle": "ჟინჟღლი", "heavy intensity drizzle": "ძლიერი ჟინჟღლი", "light intensity drizzle rain": "მსუბუქი ჟინჟღლიანი წვიმა",
    "drizzle rain": "ჟინჟღლიანი წვიმა", "heavy intensity drizzle rain": "ძლიერი ჟინჟღლიანი წვიმა",
    "shower rain and drizzle": "თავსხმა წვიმა და ჟინჟღლი", "heavy shower rain and drizzle": "ძლიერი თავსხმა და ჟინჟღლი",
    "shower drizzle": "თავსხმა ჟინჟღლი"
};

function formatKaDate(dateObj) {
    return `${kaDays[dateObj.getDay()]}, ${dateObj.getDate()} ${kaMonths[dateObj.getMonth()]}`;
}

function getKaDay(dateObj) {
    return kaDays[dateObj.getDay()];
}

function translateDesc(desc) {
    return kaWeatherDesc[desc.toLowerCase()] || desc;
}

const canvas = document.getElementById('weather-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let currentEffect = 'none';
let currentWindSpeed = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function randomFloat(min, max) { return Math.random() * (max - min) + min; }

class Particle {
    constructor(effect) {
        this.effect = effect;
        this.reset(true);
    }
    reset(initial = false) {
        this.x = Math.random() * canvas.width;
        this.y = initial ? Math.random() * canvas.height : -50;
        
        if (this.effect === 'rain') {
            this.opacity = randomFloat(0.3, 0.8);
            this.length = randomFloat(20, 40);
            this.speed = randomFloat(15, 25) + (currentWindSpeed / 5);
            this.xDelta = randomFloat(-1, 1) + (currentWindSpeed / 8); 
        } else if (this.effect === 'snow') {
            this.opacity = randomFloat(0.4, 0.9);
            this.radius = randomFloat(1.5, 4);
            this.speed = randomFloat(2, 5) + (currentWindSpeed / 10);
            this.drift = randomFloat(-1, 1) + (currentWindSpeed / 15);
            this.angle = Math.random() * Math.PI * 2;
        } else if (this.effect === 'stars') {
            this.opacity = randomFloat(0.1, 0.8);
            this.radius = Math.random() * 1.5;
            this.flickerSpeed = randomFloat(0.015, 0.04);
            this.y = Math.random() * canvas.height;
        } else if (this.effect === 'clouds') {
            this.opacity = randomFloat(0.02, 0.08);
            this.radius = randomFloat(80, 250);
            this.speed = randomFloat(0.2, 0.8) + (currentWindSpeed / 12);
            this.x = initial ? Math.random() * canvas.width : -this.radius;
            this.y = Math.random() * canvas.height;
        } else if (this.effect === 'bokeh') {
            this.opacity = randomFloat(0.05, 0.2);
            this.radius = randomFloat(10, 40);
            this.speed = randomFloat(0.5, 1.5);
            this.drift = randomFloat(-0.5, 0.5);
            this.y = initial ? Math.random() * canvas.height : canvas.height + this.radius;
        }
    }
    update() {
        if (this.effect === 'rain') {
            this.y += this.speed;
            this.x += this.xDelta;
            if (this.y > canvas.height || this.x > canvas.width || this.x < -20) this.reset();
        } else if (this.effect === 'snow') {
            this.y += this.speed;
            this.angle += 0.03;
            this.x += Math.sin(this.angle) + this.drift;
            if (this.y > canvas.height || this.x > canvas.width || this.x < -20) this.reset();
        } else if (this.effect === 'stars') {
            this.opacity += Math.sin(Date.now() * this.flickerSpeed) * 0.05;
        } else if (this.effect === 'clouds') {
            this.x += this.speed;
            if (this.x > canvas.width + this.radius) this.reset();
        } else if (this.effect === 'bokeh') {
            this.y -= this.speed;
            this.x += this.drift;
            if (this.y < -this.radius || this.x > canvas.width || this.x < -this.radius) this.reset();
        }
    }
    draw() {
        ctx.beginPath();
        if (this.effect === 'rain') {
            ctx.strokeStyle = `rgba(180, 200, 240, ${this.opacity})`;
            ctx.lineWidth = 2;
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.xDelta * 1.5, this.y + this.length);
            ctx.stroke();
        } else if (this.effect === 'snow' || this.effect === 'stars') {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(this.opacity)})`;
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.effect === 'clouds') {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(this.opacity)})`;
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.effect === 'bokeh') {
            ctx.fillStyle = `rgba(255, 230, 150, ${Math.abs(this.opacity)})`;
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function setWeatherEffect(type, windSpeed = 0) {
    if (currentEffect === type && currentWindSpeed === windSpeed) return;
    currentEffect = type;
    currentWindSpeed = windSpeed;
    particles = [];
    
    let count = 0;
    if (type === 'rain') count = 250;
    else if (type === 'snow') count = 350;
    else if (type === 'stars') count = 200;
    else if (type === 'clouds') count = 25;
    else if (type === 'bokeh') count = 30;
    
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(type));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();


function getSearchQueries(inputStr) {
    let str = inputStr.trim().toLowerCase();
    
    const foreignCitiesKa = {
        "ლონდონი": "london", "პარიზი": "paris", "რომი": "rome", "ვენა": "vienna", 
        "ბერლინი": "berlin", "მადრიდი": "madrid", "ტოკიო": "tokyo", "პეკინი": "beijing",
        "მოსკოვი": "moscow", "კიევი": "kyiv", "სტამბოლი": "istanbul", "ნიუ-იორკი": "new york",
        "ნიუ იორკი": "new york", "ამსტერდამი": "amsterdam", "ათენი": "athens", 
        "პრაღა": "prague", "ვარშავა": "warsaw", "ლისაბონი": "lisbon", "ვაშინგტონი": "washington"
    };
    if (foreignCitiesKa[str]) return [foreignCitiesKa[str]];

    const geoMap = {
        'ა':'a', 'ბ':'b', 'გ':'g', 'დ':'d', 'ე':'e', 'ვ':'v', 'ზ':'z', 'თ':'t', 
        'ი':'i', 'კ':'k', 'ლ':'l', 'მ':'m', 'ნ':'n', 'ო':'o', 'პ':'p', 'ჟ':'zh', 
        'რ':'r', 'ს':'s', 'ტ':'t', 'უ':'u', 'ფ':'p', 'ქ':'k', 'ღ':'gh', 'ყ':'k', 
        'შ':'sh', 'ჩ':'ch', 'ც':'ts', 'ძ':'dz', 'წ':'ts', 'ჭ':'ch', 'ხ':'kh', 'ჯ':'j', 'ჰ':'h'
    };
    
    const corrections = { 'qobuleti': 'kobuleti', 'qutaisi': 'kutaisi', 'tfilisi': 'tbilisi', 'sokhumi': 'sukhumi' };
    
    let transliterated = str.split('').map(c => geoMap[c] || c).join('');
    transliterated = corrections[transliterated] || transliterated;

    let queries = [str, transliterated];
    
    if (transliterated.endsWith('i') && transliterated.length > 3) {
        queries.push(transliterated.slice(0, -1));
    }
        return [...new Set(queries)]; 
}

function isGeorgianText(text) {
    return /[\u10D0-\u10FA]/.test(text);
}

async function fetchWeatherData(rawCity) {
    try {
        errorMsg.style.opacity = '0';
        searchBtn.style.transform = 'scale(0.9)';
        
        const queries = getSearchQueries(rawCity);
        let geoData = null;

        for (const q of queries) {
            const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${q}&limit=1&appid=${API_KEY}`);
            const data = await geoRes.json();
            if (data && data.length > 0) {
                geoData = data[0];
                break;
            }
        }

        if (!geoData) {
            const fallbackRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${rawCity}&appid=${API_KEY}`);
            if (fallbackRes.ok) {
                const fd = await fallbackRes.json();
                geoData = { lat: fd.coord.lat, lon: fd.coord.lon, name: fd.name };
            } else {
                throw new Error("City not found");
            }
        }

        const lat = geoData.lat;
        const lon = geoData.lon;
        
        let finalCityNameKa = geoData.name;
        if (geoData.local_names && geoData.local_names.ka) {
            finalCityNameKa = geoData.local_names.ka; // თუ API-მ იცის ქართული სახელი
        } else if (isGeorgianText(rawCity)) {
            finalCityNameKa = rawCity.charAt(0).toUpperCase() + rawCity.slice(1);
        }

        const [currRes, foreRes] = await Promise.all([
            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=ka&appid=${API_KEY}`),
            fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=ka&appid=${API_KEY}`)
        ]);

        searchBtn.style.transform = 'scale(1)';

        if (!currRes.ok) throw new Error("Weather data error");

        const current = await currRes.json();
        const forecast = await foreRes.json();

        updateUIDashboard(current, forecast, finalCityNameKa);
        
    } catch (error) {
        errorMsg.style.opacity = '1';
        searchBtn.style.transform = 'scale(1)';
    }
}

function getMoonPhase(date) {
    let year = date.getFullYear(), month = date.getMonth() + 1, day = date.getDate();
    if (month < 3) { year--; month += 12; }
    let c = 365.25 * year, e = 30.6 * ++month;
    let jd = c + e + day - 694039.09;
    let phase = jd / 29.5305882;
    let cycle = phase - Math.floor(phase);
    
    if (cycle < 0.04 || cycle > 0.96) return { name: "ახალი მთვარე", icon: "🌑" };
    if (cycle < 0.21) return { name: "მზარდი ნამგალა", icon: "🌒" };
    if (cycle < 0.29) return { name: "პირველი მეოთხედი", icon: "🌓" };
    if (cycle < 0.46) return { name: "მზარდი მთვარე", icon: "🌔" };
    if (cycle < 0.54) return { name: "სავსე მთვარე", icon: "🌕" };
    if (cycle < 0.71) return { name: "კლებადი მთვარე", icon: "🌖" };
    if (cycle < 0.79) return { name: "ბოლო მეოთხედი", icon: "🌗" };
    return { name: "კლებადი ნამგალა", icon: "🌘" };
}

function getHourlyInterpolated(list) {
    let hourly = [];
    for (let i = 0; i < 8; i++) {
        let start = list[i];
        let end = list[i+1] || list[i];
        
        let tempStart = start.main.temp;
        let tempEnd = end.main.temp;
        let dtStart = start.dt;
        
        hourly.push({ dt: dtStart, temp: tempStart, icon: start.weather[0].icon });
        hourly.push({ dt: dtStart + 3600, temp: tempStart + (tempEnd - tempStart) * 0.33, icon: start.weather[0].icon });
        hourly.push({ dt: dtStart + 7200, temp: tempStart + (tempEnd - tempStart) * 0.66, icon: end.weather[0].icon });
    }
    return hourly.slice(0, 24);
}

function updateUIDashboard(curr, fore, cityNameKa) {
    const todayStr = new Date().toISOString().split('T')[0]; 
    const todayForecasts = fore.list.filter(item => item.dt_txt.startsWith(todayStr));
    
    let trueMax = curr.main.temp;
    let trueMin = curr.main.temp;
    
    if(todayForecasts.length > 0) {
        trueMax = Math.max(...todayForecasts.map(i => i.main.temp_max), curr.main.temp);
        trueMin = Math.min(...todayForecasts.map(i => i.main.temp_min), curr.main.temp);
    }

    document.getElementById('city-name').innerText = cityNameKa;
    document.getElementById('temp').innerText = Math.round(curr.main.temp);
    document.getElementById('desc').innerText = translateDesc(curr.weather[0].description);
    document.getElementById('feels-like').innerText = Math.round(curr.main.feels_like) + "°";
    document.getElementById('temp-max').innerText = Math.round(trueMax) + "°";
    document.getElementById('temp-min').innerText = Math.round(trueMin) + "°";
    
    document.getElementById('wind').innerText = curr.wind.speed.toFixed(1);
    document.getElementById('humidity').innerText = curr.main.humidity;
    document.getElementById('visibility').innerText = (curr.visibility / 1000).toFixed(1);
    document.getElementById('pressure').innerText = curr.main.pressure;
    
    const formatTime = (ts) => {
        let d = new Date(ts * 1000);
        return d.getHours() + ":" + String(d.getMinutes()).padStart(2, '0');
    };
    
    document.getElementById('current-date').innerText = formatKaDate(new Date());
    document.getElementById('sunrise').innerText = formatTime(curr.sys.sunrise);
    document.getElementById('sunset').innerText = formatTime(curr.sys.sunset);

    const moon = getMoonPhase(new Date());
    document.getElementById('moon-phase-name').innerText = moon.name;
    document.getElementById('moon-icon').innerText = moon.icon;

    const mainCondition = curr.weather[0].main.toLowerCase();
    const isNight = curr.weather[0].icon.includes('n');
    document.getElementById('main-icon').src = `https://openweathermap.org/img/wn/${curr.weather[0].icon}@4x.png`;
    
    updateAppTheme(mainCondition, isNight, curr.wind.speed);
    
    const hourlyData = getHourlyInterpolated(fore.list);
    renderHourlyList(hourlyData);
    
    renderDailyList(fore.list);

    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    dashboard.style.opacity = '1';
    dashboard.style.pointerEvents = 'auto';
}

function updateAppTheme(condition, isNight, windSpeed) {
    const bg = document.getElementById('app-background');
    let effect = 'none';
    let themeClass = 'bg-sunny';

    if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm')) {
        themeClass = 'bg-rainy'; effect = 'rain';
    } else if (condition.includes('snow')) {
        themeClass = 'bg-snowy'; effect = 'snow';
    } else if (isNight) {
        themeClass = 'bg-night'; effect = condition.includes('cloud') ? 'clouds' : 'stars';
    } else if (condition.includes('cloud')) {
        themeClass = 'bg-cloudy'; effect = 'clouds';
    } else {
        themeClass = 'bg-sunny'; effect = 'bokeh';
    }

    bg.className = `fixed inset-0 -z-10 transition-all duration-1500 ${themeClass}`;
    setWeatherEffect(effect, windSpeed);
}

function renderHourlyList(list) {
    const container = document.getElementById('hourly-list');
    container.innerHTML = "";
    list.forEach(item => {
        let dateObj = new Date(item.dt * 1000);
        let time = String(dateObj.getHours()).padStart(2, '0') + ":00";
        container.innerHTML += `
            <div class="min-w-[100px] snap-center flex flex-col items-center bg-white/5 p-6 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                <span class="text-xs text-white/60 mb-3">${time}</span>
                <img src="https://openweathermap.org/img/wn/${item.icon}.png" class="w-12 h-12 drop-shadow-md">
                <span class="text-2xl font-bold mt-3">${Math.round(item.temp)}°</span>
            </div>`;
    });
}

function renderDailyList(list) {
    const container = document.getElementById('daily-list');
    container.innerHTML = "";
    
    const localeDays = [];
    const dailyData = [];
    
    list.forEach(item => {
        const dateObj = new Date(item.dt * 1000);
        const dateStr = dateObj.toLocaleDateString('en-CA');
        const dayKa = getKaDay(dateObj);
        
        if(!localeDays.includes(dateStr) && localeDays.length < 5) {
            localeDays.push(dateStr);
            const dayForecasts = list.filter(f => new Date(f.dt * 1000).toLocaleDateString('en-CA') === dateStr);
            const max = Math.max(...dayForecasts.map(f => f.main.temp_max));
            const min = Math.min(...dayForecasts.map(f => f.main.temp_min));
            const midDay = dayForecasts.find(f => f.dt_txt.includes("12:00:00")) || dayForecasts[0];
            
            dailyData.push({ 
                day: dayKa, 
                max: max, 
                min: min, 
                icon: midDay.weather[0].icon, 
                desc: translateDesc(midDay.weather[0].description) 
            });
        }
    });
    
    dailyData.forEach((item, index) => {
        const displayName = index === 0 ? "დღეს" : item.day;
        container.innerHTML += `
            <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                <span class="w-28 font-medium text-white/90 capitalize">${displayName}</span>
                <div class="flex items-center gap-3 justify-center flex-1 hidden md:flex">
                    <img src="https://openweathermap.org/img/wn/${item.icon}.png" class="w-10 h-10 drop-shadow-md">
                    <span class="text-sm text-white/60 capitalize">${item.desc}</span>
                </div>
                <div class="w-32 text-right flex justify-end gap-4 items-baseline">
                    <span class="font-bold text-2xl">${Math.round(item.max)}°</span>
                    <span class="font-medium text-xl text-white/40">${Math.round(item.min)}°</span>
                </div>
            </div>`;
    });
}

function handleSearch() {
    const city = input.value.trim();
    if (city !== '') {
        fetchWeatherData(city);
    }
}

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

searchBtn.addEventListener('click', handleSearch);

backBtn.addEventListener('click', () => {
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'auto';
    dashboard.style.opacity = '0';
    dashboard.style.pointerEvents = 'none';
    input.value = '';
    setWeatherEffect('none');
});
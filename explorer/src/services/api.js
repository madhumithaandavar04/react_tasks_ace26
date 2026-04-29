const base_url = import.meta.env.VITE_BASE_URL;
/**
 * get places and return the places array
 * @returns places
 */
export const getPlaces = async () => {
    try {
        const response = await fetch(base_url);
        if (!response.ok) throw new Error(`Failed to get Places : ${response.statusText}`);
        return await response.json();
    } catch (error) {
        console.error("Failed to load places:", error.message);
        throw error;
    }
}

/**
 * get destination names
 * @returns place names
 */
export const getPlaceNames = async () => {
    try {
        const places = await getPlaces();
        return places.map(place => place.city);
    } catch (error) {
        console.error("Failed to load placeNames");
    }
}

/**
 * get a specific city detail
 * @param {*} city 
 * @returns city detail
 */
export const getPlaceDetail = async (city) => {
    try {
        const response = await fetch(`${base_url}/places/${city}`);
        return await response.json();
    } catch (error) {
        console.error("Failed to load placeDetail");
    }
}

/**
 * get similar place details
 * @param {*} city 
 * @returns place detail
 */
export const getSimilarPlaces = async (city) => {
    try {
        const response = await fetch(`${base_url}/places/related/${city}`);
        const similarCities = await response.json();
        const places = await getPlaces();
        const similarPlaces = places.filter((place) => similarCities.includes(place.city));
        return similarPlaces;
    } catch (error) {
        console.error("Failed to fetch similarPlaces:", error.message);
    }
}

/**
 * get weather of a city
 * @param {*} city 
 * @returns 
 */
export const getWeather = async (city) => {
    try {
        const apiKey = import.meta.env.VITE_WEATHER_API;
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const weather = await response.json();
        return weather.main.temp;
    } catch (error) {
        console.error("Weather fetch failed");
    }
}
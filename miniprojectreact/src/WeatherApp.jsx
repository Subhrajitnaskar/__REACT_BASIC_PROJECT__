import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherinfo] = useState({
        city: "Delhi",
        feelslike: 25.85,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
    });

    let updateInfo = (newinfo) => {
        setWeatherinfo(newinfo);
    };

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather app</h2>

            <SearchBox updateInfo={updateInfo} />

            <InfoBox info={weatherInfo} />
        </div>
    );
}
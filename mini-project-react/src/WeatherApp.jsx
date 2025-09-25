import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){

  const [weatherInfo, setWeatherInfo] = useState({
    city:"Australia",
    temp: 24.84,
    tempMax: 25.05,
    tempMin: 25.05,
    humidity: 25.05,
    feelsLike: 24.84,
    weather: "haze",
  })

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo)
  }

    return (
        <div style={{textAlign:"center"}}> 
            <h1>Weather App By Ashwani</h1>
            <SearchBox updateInfo = {updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}
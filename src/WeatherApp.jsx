import { useState } from "react";
import SearchBox from "./SearchBox"
import WeatherInfo from "./WeatherInfo"


export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
      city: "Delhi",
      feelsLike: 32.48,
      humidity: 58,
      temp: 30.02,
      tempMax: 32.75,
      tempMin: 28.94,
      weather: "smoke",
    });

    let updateWeatherInfo = (result) =>{
      setWeatherInfo(result);
    }     


    return (
      <>
        <div className="WeatherApp">
          <SearchBox updateWeatherInfo = {updateWeatherInfo}/>
          <br />
          <br />
          <WeatherInfo info = {weatherInfo}/>
        </div>
      </>
    );
}
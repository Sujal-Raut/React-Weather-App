import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateWeatherInfo }) {
  let [city, setCity] = useState("");
  let [err, setErr] = useState(false);

  const API_URL = import.meta.env.VITE_WEATHER_API_URL;
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let jsonResponse = await response.json();

      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        feelsLike: jsonResponse.main.feels_like,
        humidity: jsonResponse.main.humidity,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleChange = async (evt) => {
    await setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try {
      console.log(city);
      evt.preventDefault();
      setCity("");

      let newInfo = await getWeatherInfo();
      updateWeatherInfo(newInfo);
    } catch (err) {
      setErr(true);
    }
  };

  return (
    <>
      <h3>Search for the weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="City Name"
          variant="outlined"
          required
          onChange={handleChange}
          value={city}
        ></TextField>
        <br />
        <br />
        <Button variant="contained" size="medium" type="Submit">
          Search
        </Button>
        {err && <p style={{ color: "red" }}> No such place exists!</p>}
      </form>
    </>
  );
}

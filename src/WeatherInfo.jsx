import Card from '@mui/material/Card';
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import "./WeatherInfo.css";


export default function WeatherInfo({info}) {
  
    let hot = {
      HOT_URL:
      "https://images.unsplash.com/photo-1491929007750-dce8ba76e610?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    ,icon: "fa-solid fa-sun",
    style: "yellow"
   };

    let cold = {
      COLD_URL:
      "https://images.unsplash.com/photo-1433162653888-a571db5ccccf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      icon: "fa-solid fa-snowflake",
      style: "blue" 
    };

    let rainy = { 
      RAINY_URL: "https://images.unsplash.com/photo-1772354011434-e6d5ff04c211?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      icon: "fa-solid fa-cloud-showers-water",
      style: "silver"
    }


  return (
    <>
      <div>
        <h2>Weather Info</h2>
        <div className="card-container">
          <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={
                  info.humidity > 80
                    ? rainy.RAINY_URL
                    : info.temp > 25
                      ? hot.HOT_URL
                      : cold.COLD_URL
                }
                alt="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {info.city}
                  <i
                    className={
                      info.humidity > 80
                        ? rainy.icon
                        : info.temp > 25
                          ? hot.icon
                          : cold.icon
                    }
                    style={{
                      color:
                        info.humidity > 80
                          ? rainy.style
                          : info.temp > 25
                            ? hot.style
                            : cold.style,
                    }}
                  ></i>
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary" }}
                  component={"span"}
                >
                  <p>Temperature = {info.temp}&deg;C </p>
                  <p>Humidity = {info.humidity}</p>

                  <p>Minimum Temprature = {info.tempMin}&deg;C</p>
                  <p>Maximum Temperature = {info.tempMax}&deg;C</p>
                </Typography>
                <p>
                  Weather in {info.city} is <i>{info.weather}</i> and feels like{" "}
                  {info.feelsLike}
                </p>
              </CardContent>
            </CardActionArea>
          </Card>
        </div>
      </div>
    </>
  );
}

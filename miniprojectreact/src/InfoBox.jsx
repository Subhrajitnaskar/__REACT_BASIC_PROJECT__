import Card from '@mui/material/Card';
// import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {

    const HOT_URL =
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800";

    const COLD_URL =
        "https://images.unsplash.com/photo-1517299321609-52687d1bc55a";

    const RAIN_URL =
        "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0";

    return (
        <div className="InfoBox">
            {/* <h1>WeatherInfo - {info.weather}</h1> */}

            <div className="cardContainer">

                <Card sx={{ maxWidth: 345 }}>

                    <CardMedia
                        sx={{ height: 140 }}
                        image={
                            info.humidity > 80
                                ? RAIN_URL
                                : info.temp > 15
                                    ? HOT_URL
                                    : COLD_URL
                        }
                        title="Weather Image"
                    />

                    <CardContent>

                        <Typography gutterBottom variant="h5" component="div">

                            {info.city}

                            {" "}

                            {info.humidity > 80 ? (
                                <ThunderstormIcon />
                            ) : info.temp > 15 ? (
                                <SunnyIcon />
                            ) : (
                                <AcUnitIcon />
                            )}

                        </Typography>

                        <Typography
                            component="div"
                            variant="body2"
                            sx={{ color: "text.secondary" }}
                        >
                            <div>Temperature = {info.temp}&deg;C</div>
                            <div>Humidity = {info.humidity}%</div>
                            <div>Min Temp = {info.tempMin}&deg;C</div>
                            <div>Max Temp = {info.tempMax}&deg;C</div>
                            <div>
                                The weather can be described as <i>{info.weather}</i> and feels like{" "}
                                {info.feelslike}&deg;C
                            </div>
                        </Typography>

                    </CardContent>

                    {/*
                    <CardActions>
                        <Button size="small">Share</Button>
                        <Button size="small">Learn More</Button>
                    </CardActions>
                    */}

                </Card>

            </div>

        </div>
    );
}
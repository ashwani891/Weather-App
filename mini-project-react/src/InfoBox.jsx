import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
    const INIT_URL = 
    "https://images.unsplash.com/photo-1624951562998-e9dac1de6b8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGR1c2slMjBza3l8ZW58MHx8MHx8fDA%3D"
    const HOT_URL = 
    "https://media.istockphoto.com/id/824845572/photo/thermometer-sun-high-degres-hot-summer-day-high-summer-temperatures.webp?a=1&b=1&s=612x612&w=0&k=20&c=DPDwtq156djUSKSd57TR23BmU4vzC8xqolwMkqHCdfU="
    const COLD_URL = 
    "https://media.istockphoto.com/id/1040375916/photo/teenage-girl-blowing-nose-on-winter-day.webp?a=1&b=1&s=612x612&w=0&k=20&c=6dQy41KF9LXDAB6JaMm4YaVNlQ8GF4rVOguK_RYc3Mg="
    const RAINY_URL = 
    "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=sw_CRZcGopaGHDWqtT1M8y64k5uCcq-nro55Bw3YzyQ="


    return (
    <div className="InfoBox">
    <div className='cardContainer'>
    <Card sx={{ maxWidth: 345 }}>      
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80 
            ? RAINY_URL 
            : info.temp > 15 
            ? HOT_URL 
            : COLD_URL 
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
            info.humidity > 80 
            ? <ThunderstormIcon/>
            : info.temp > 15 
            ? <SunnyIcon/>
            : <SevereColdIcon/> 
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
          <div>Temperature = {info.temp}&deg;C</div>
          <div>TempMax = {info.tempMax}&deg;C</div>
          <div>TempMin = {info.tempMin}&deg;C</div>
          <div>Humidity = {info.humidity}</div>
          <div>Weather describe as <i>{info.weather}</i> and FeelsLike = {info.feelsLike}</div>
        </Typography>
      </CardContent>
    </Card>
    </div>    
    </div>
    )
}
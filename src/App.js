import { useState } from "react"
import sun from "./assets/sun.png"
import fog from "./assets/fog.png"
import rain from "./assets/rain.png"
import cloud from "./assets/image.png"
import thunder from "./assets/thunder.png"
import axios from "axios"
function App() {
  const [city, setcity] = useState("")
  const [load, setload] = useState(true)
  const [temp, settemp] = useState("")
  const [climate, setclimate] = useState("")
  const [description, setdescription] = useState("")
  const [wind,setwind]=useState("")
  const [humidity,sethumidity]=useState("")
  const [cntry,setcntry]=useState("")
  const [val, setval] = useState(true)
  const [place, setplace] = useState("")
  var tem = false
  if (temp > 0) {
    tem = true
  }
  else
    tem = false
  function handlechange(evt) {
    setcity(evt.target.value)
  }
  function weather() {
    var weather = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=d1b4414fdb65f7ee8de62b79b2d74337`)
    weather.then((weatherdata) => {
      settemp(Math.floor(weatherdata.data.main.temp))
      setclimate(weatherdata.data.weather[0].main)
      setdescription(weatherdata.data.weather[0].description)
      setplace(weatherdata.data.name)
      sethumidity(weatherdata.data.main.humidity)
      setwind(weatherdata.data.wind.speed)
      setcntry(weatherdata.data.sys.country)
      if (temp > 0)
        setval(true)
    }).catch((errmsg) => {
      setval(false)
    })
    setcity("")
    setload(false)
  }

  return (
    <div className="flex justify-center flex-col items-center">
      <h1 className="text-white text-2xl font-bold">Weather App</h1>
      <div>
        {val ? "" : <p className="text-red-400 text-sm">Enter valid city</p>}
        <input value={city} onChange={handlechange} className="p-2 rounded border border-gray-600 bg-transparent text-white" type="text" placeholder="Enter the city" />
        <button onClick={weather} className="bg-sky-300/70 ml-3 p-2 rounded-full  hover:bg-sky-300/90 hover:translate-y-1 ">🔎</button>
      </div>
      {load ? "" : <div className={` flex flex-col w-96 text-gray-800  font-bold h-64 p-6 rounded m-5 ${climate === "Clear"
          ? "bg-gradient-to-r from-orange-500/40 to-yellow-600/30"
          : climate === "Clouds"
            ? "bg-gradient-to-r from-gray-400/40 to-gray-600/30"
            : climate === "Rain"
              ? "bg-gradient-to-r from-blue-400/40 to-blue-700/30"
              : climate === "Haze"
                ? "bg-gradient-to-r from-gray-300/40 to-yellow-200/30"
                : "bg-gray-300"
        }`}>
        {climate === "Clear" ? <img src={sun} alt="sun" className="w-16 h-14" />
          : climate === "Haze" ? <img src={fog} alt="sun" className="w-16 h-14" />
            : climate === "Rain" ? <img src={rain} alt="sun" className="w-16 h-14" />
              : climate === "Clouds" ? <img src={cloud} alt="sun" className="w-16 h-14" />
                : climate === "Thunderstorm" ? <img src={thunder} alt="sun" className="w-16 h-14" /> : ""}
        <p className="text-3xl">{temp}{tem ? <span>°C</span> : ""}</p>

        <p>City: {place},{cntry}</p>
        <p>Weather: {climate} </p>
        <p>Description: {description}</p>
        <p>Humidity: {humidity}%</p>
        <p>Wind Speed: {wind}</p>
      </div>}

    </div>
  )
}
export default App
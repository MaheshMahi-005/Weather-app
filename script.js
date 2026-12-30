const weatherCast =document.querySelector(".weatherCast");
const cityName =document.querySelector(".cityName");
const card = document.querySelector(".card");
const apiKey = "35af75e2ba7f538a90a0bc71cd43b6a5";

weatherCast.addEventListener("submit",async event =>{
event.preventDefault();
const city = cityName.value;
   if(city){
      try{
         const weatherData =await getWeather(city);
         displayWeather(weatherData);
      }
      catch(error){
         console.log(error);
         errorDisplay(error);
      }
   }
   else{
    errorDisplay("Please Enter a city");
   }

});

async function getWeather(city) {
   const apiurl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
   const res = await fetch(apiurl);
   if(!res.ok){
      throw new Error("Could not fecth Weather data");
   }
   return await res.json();
}
function displayWeather(data){
   const {name:city,main:{temp, humidity},weather:[{description,id}]} = data;
   card.textContent = "";
   card.style.display ="flex";
   const cityDisplay =document.createElement("h1");
   const tempDisplay =document.createElement("p");
   const humidityDisplay =document.createElement("p");
   const descDisplay =document.createElement("p");
   const weatherEmojy =document.createElement("p");
   
   cityDisplay.textContent =city;
   tempDisplay.textContent =`${(temp -273.15).toFixed(1)}°C`
   humidityDisplay.textContent = `Humidity:${humidity}%`;
   descDisplay.textContent = description;
   weatherEmojy.textContent = getWeatherEmojy(id);


   cityDisplay.classList.add("cityDisplay");
   tempDisplay.classList.add("tempDisplay");
   humidityDisplay.classList.add("humidityDisplay");
   descDisplay.classList.add("descDisplay");
   weatherEmojy.classList.add("iconDisplay");


   card.appendChild(cityDisplay);
   card.appendChild(tempDisplay);
   card.appendChild(humidityDisplay);
   card.appendChild(descDisplay);
   card.appendChild(weatherEmojy);
}

function getWeatherEmojy(weatherId){

      switch(true){
         case (weatherId >=200 && weatherId < 300):
            return "🌧";
         case (weatherId >=300 && weatherId < 400):
            return "☔";
         case (weatherId >=400 && weatherId < 500):
            return "";
         case (weatherId >=500 && weatherId < 600):
            return "⛈";
         case (weatherId >=600 && weatherId < 700):
            return "⛄";
         case (weatherId >=700 && weatherId < 800):
            return "🌫";
         case (weatherId):
            return "☀";
         case (weatherId >=801 && weatherId < 810):
            return "🌥";  
         default:
            return "❔";
      }
}

function errorDisplay(message){
 const errDisplay = document.createElement("p")

 errDisplay.textContent = message;
 errDisplay.classList.add("errorDisplay");
 card.textContent ="";
 card.style.display="flex";
 card.appendChild(errDisplay)
}
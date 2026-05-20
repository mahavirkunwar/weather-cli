// Get the city name from the command line
let city = process.argv[2];

if (city === undefined) {
	console.log("Please provide a city name.");
	console.log("Example: node weather.js London");
	process.exit(1);
}

async function checkWeather() {
	try {
		console.log("Looking up coordinates for " + city + "...");

		// 1. Get the GPS coordinates (latitude and longitude)
		let locationLink = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&language=en&format=json";
		let locationResponse = await fetch(locationLink);
		let locationData = await locationResponse.json();

		if (!locationData.results) {
			console.log("Sorry, could not find that city.");
			return;
		}

		// Save the first result into simple variables
		let firstResult = locationData.results[0];
		let lat = firstResult.latitude;
		let lon = firstResult.longitude;
		let fullName = firstResult.name + ", " + firstResult.country;

		// 2. Ask the weather API for the temperature at those coordinates
		let weatherLink = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current_weather=true";
		let weatherResponse = await fetch(weatherLink);
		let weatherData = await weatherResponse.json();

		// Pull out just the info we want
		let currentTemp = weatherData.current_weather.temperature;
		let wind = weatherData.current_weather.windspeed;

		// 3. Print the final results!
		console.log("");
		console.log("----------------------------");
		console.log("Weather for " + fullName);
		console.log("Temperature: " + currentTemp + " C");
		console.log("Wind Speed: " + wind + " km/h");
		console.log("----------------------------");

	} catch (error) {
		console.log("Something went wrong:", error.message);
	}
}

// Run the function
checkWeather();

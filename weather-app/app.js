const yargs = require('yargs/yargs')(process.argv.slice(2));
const chalk = require('chalk');

// Parse command line arguments
const argv = yargs
  .option('city', {
    type: 'string',
    describe: 'City name for weather',
    demandOption: true
  })
  .help()
  .argv;

console.log(`Fetching weather for ${argv.city}`);

// Simulated weather data for different cities
const weatherData = {
  'new york': {
    temperature: '72°F',
    condition: 'Partly Cloudy',
    humidity: '65%',
    windSpeed: '12 mph'
  },
  'london': {
    temperature: '58°F',
    condition: 'Rainy',
    humidity: '85%',
    windSpeed: '15 mph'
  },
  'tokyo': {
    temperature: '68°F',
    condition: 'Sunny',
    humidity: '55%',
    windSpeed: '8 mph'
  },
  'paris': {
    temperature: '62°F',
    condition: 'Cloudy',
    humidity: '70%',
    windSpeed: '10 mph'
  },
  'sydney': {
    temperature: '75°F',
    condition: 'Clear',
    humidity: '60%',
    windSpeed: '14 mph'
  }
};

// Get weather for the specified city
function getWeather(city) {
  const cityLower = city.toLowerCase();
  const weather = weatherData[cityLower];

  if (weather) {
    console.log('\n' + chalk.cyan.bold('='.repeat(50)));
    console.log(chalk.yellow.bold(`Weather for ${chalk.green.underline(city.toUpperCase())}`));
    console.log(chalk.cyan.bold('='.repeat(50)) + '\n');
    
    console.log(chalk.white('🌡️  Temperature: ') + chalk.red.bold(weather.temperature));
    console.log(chalk.white('☁️  Condition: ') + chalk.blue.bold(weather.condition));
    console.log(chalk.white('💧 Humidity: ') + chalk.cyan.bold(weather.humidity));
    console.log(chalk.white('💨 Wind Speed: ') + chalk.magenta.bold(weather.windSpeed));
    
    console.log('\n' + chalk.cyan.bold('='.repeat(50)) + '\n');
  } else {
    console.log('\n' + chalk.red.bold('❌ Error: ') + 
                chalk.yellow(`Weather data not available for "${city}"`));
    console.log(chalk.gray('Available cities: New York, London, Tokyo, Paris, Sydney\n'));
  }
}

// Execute the weather fetch
getWeather(argv.city);

/*
rm -rf node_modules  # Delete dependencies
npm install          # Reinstall from package.json
node app.js --city="London"  # Verify it works*/
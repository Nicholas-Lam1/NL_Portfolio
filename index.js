export function loadWeather() {
    fetch('weather.html')
    .then(response => {
        if (!response.ok) {
        throw new Error('Failed to load content');
        }
        return response.text();
    })
    .then(data => {
        document.getElementById('content').innerHTML = data;
        getWeather();
    })
    .catch(error => {
        console.error('Error loading content:', error);
    });
}

function generateWeatherPlot(data) {
    if (data && data.hourly && data.hourly.time && data.hourly.temperature_2m) {
        const date = data.hourly.time.map(timestamp => {
            return new Date(timestamp).toLocaleString(); 
        });

        const temperatures = data.hourly.temperature_2m;

        const plot = document.getElementById("weatherPlot");

        const trace = {
            x: date,
            y: temperatures,
            type: 'scatter',
            mode: 'lines+markers',
            name: 'Temperature (°C)',
        };

        const layout = {
            title: 'Temperature Over Time',
            xaxis: { 
                title: 'Date', 
            },
            yaxis: { title: 'Temperature (°C)' }
        };

        const plotData = [trace];

        Plotly.newPlot(plot, plotData, layout);    
        
        console.log('Times:', times);
        console.log('Temperatures:', temperatures);
    } else {
        console.error('Unexpected API response format:', data);
    }
}
        
// https://api.open-meteo.com/v1/forecast?latitude=51.0501&longitude=-114.0853&hourly=temperature_2m&timezone=auto&format=json&timeformat=unixtime
export function getWeather(lat = 51.0501, lon = -114.0853) {
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m&timezone=auto`;

    fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();    
    })
    .then(data => {
        generateWeatherPlot(data);
    })
    .catch(error => {
        console.error('There has been a problem with your fetch operation:', error);
    });
}
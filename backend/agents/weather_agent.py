def weather_agent(location):

    weather = {

        "Penang": {
            "temperature": "31°C",
            "condition": "Sunny",
            "humidity": "70%"
        },

        "Langkawi": {
            "temperature": "32°C",
            "condition": "Partly Cloudy",
            "humidity": "75%"
        },

        "Kuala Lumpur": {
            "temperature": "30°C",
            "condition": "Thunderstorms",
            "humidity": "80%"
        }

    }

    return weather.get(location, {
        "temperature": "Unknown",
        "condition": "Unknown",
        "humidity": "Unknown"
    })
    
def weather_agent(location):

    weather_data = {

        "Penang": {
            "temperature": "31°C",
            "condition": "Sunny",
            "humidity": "70%"
        },

        "Langkawi": {
            "temperature": "30°C",
            "condition": "Cloudy",
            "humidity": "75%"
        },

        "Kuala Lumpur": {
            "temperature": "29°C",
            "condition": "Rainy",
            "humidity": "80%"
        }

    }

    return weather_data.get(location, {
        "temperature": "N/A",
        "condition": "Unknown",
        "humidity": "N/A"
    })
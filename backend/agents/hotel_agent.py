def hotel_agent(location):

    hotels = {

        "Penang": [
            "Eastern & Oriental Hotel",
            "Bayview Hotel"
        ],

        "Langkawi": [
            "Berjaya Langkawi Resort",
            "The Datai Langkawi"
        ],

        "Kuala Lumpur": [
            "Mandarin Oriental KL",
            "Traders Hotel"
        ]

    }

    return hotels.get(location, ["No hotel recommendations"])
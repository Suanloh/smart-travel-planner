def hotel_agent(location):

    hotels = {

        "Penang": [
            "Eastern & Oriental Hotel",
            "Bayview Hotel",
            "G Hotel"
        ],

        "Langkawi": [
            "Berjaya Langkawi Resort",
            "The Westin Langkawi",
            "Aloft Langkawi"
        ],

        "Kuala Lumpur": [
            "Traders Hotel",
            "Mandarin Oriental",
            "Hilton KL"
        ]

    }

    return hotels.get(location, ["No hotels found"])
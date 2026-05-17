def itinerary_agent(location):

    itineraries = {

        "Penang": [
            "Day 1: Georgetown Tour",
            "Day 2: Penang Hill"
        ],

        "Langkawi": [
            "Day 1: Island Hopping",
            "Day 2: Sky Bridge"
        ],

        "Kuala Lumpur": [
            "Day 1: KLCC and Bukit Bintang",
            "Day 2: Batu Caves"
        ]

    }

    return itineraries.get(location, ["No itinerary available"])
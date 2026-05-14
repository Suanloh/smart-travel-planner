def itinerary_agent(location):

    itineraries = {

        "Penang": [
            "Day 1: Georgetown Heritage Tour",
            "Day 2: Penang Hill and Kek Lok Si",
            "Day 3: Batu Ferringhi Beach"
        ],

        "Langkawi": [
            "Day 1: Sky Bridge Adventure",
            "Day 2: Island Hopping Tour",
            "Day 3: Relax at Pantai Cenang"
        ],

        "Kuala Lumpur": [
            "Day 1: Petronas Twin Towers",
            "Day 2: Batu Caves and Shopping",
            "Day 3: KL Tower and Night Market"
        ]

    }

    return itineraries.get(location, ["No itinerary found"])
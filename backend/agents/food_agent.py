def food_agent(location):

    foods = {

        "Penang": [
            "Char Kuey Teow",
            "Asam Laksa",
            "Nasi Kandar"
        ],

        "Langkawi": [
            "Seafood",
            "Laksa Kedah",
            "Satay"
        ],

        "Kuala Lumpur": [
            "Nasi Lemak",
            "Roti Canai",
            "Bak Kut Teh"
        ]

    }

    return foods.get(location, ["No food recommendations"])
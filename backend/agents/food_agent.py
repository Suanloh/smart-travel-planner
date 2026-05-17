def food_agent(location):

    foods = {

        "Penang": [
            "Char Kuey Teow",
            "Asam Laksa"
        ],

        "Langkawi": [
            "Ikan Bakar",
            "Seafood Noodles"
        ],

        "Kuala Lumpur": [
            "Nasi Lemak",
            "Satay"
        ]

    }

    return foods.get(location, ["No food recommendations"])
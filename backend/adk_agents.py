from google.adk.agents import Agent

budget_agent = Agent(
    name="BudgetAgent",
    instruction="You help users manage travel budgets."
)

hotel_agent = Agent(
    name="HotelAgent",
    instruction="You recommend hotels based on destination."
)

food_agent = Agent(
    name="FoodAgent",
    instruction="You recommend local foods and restaurants."
)

weather_agent = Agent(
    name="WeatherAgent",
    instruction="You provide weather information for travel destinations."
)

itinerary_agent = Agent(
    name="ItineraryAgent",
    instruction="You create travel itineraries."
)
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from agents.budget_agent import budget_agent
from agents.hotel_agent import hotel_agent
from agents.food_agent import food_agent
from agents.itinerary_agent import itinerary_agent
from agents.weather_agent import weather_agent

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Backend working"
    }

@app.get("/plan")
def plan_trip(location: str = "Penang"):

    return {

        "location": location,

        "budget": budget_agent(3, 1500),

        "hotels": hotel_agent(location),

        "foods": food_agent(location),

        "itinerary": itinerary_agent(location),

        "weather": weather_agent(location)

    }
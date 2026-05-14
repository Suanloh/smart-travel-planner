import { useState } from "react";
import penangImage from "./assets/penang.jpeg";

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleAsk() {

    if (!question) return;

    try {

      setLoading(true);

      const response = await fetch(
        `http://127.0.0.1:8001/plan?location=${question}`
      );

      const data = await response.json();

      setAnswer(data);

    } catch (error) {

      console.log(error);

      alert("Backend connection failed");

    } finally {

      setLoading(false);

    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-500">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">

        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
          Smart Travel Planner
        </h1>

        <div className="space-x-6 text-gray-700 font-semibold">
          <button>Home</button>
          <button>Destinations</button>
          <button>About</button>
        </div>

      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-20 px-6">

        <h2 className="text-6xl font-bold text-white">
          Plan Your Dream Trip with AI
        </h2>

        <p className="mt-6 text-xl text-white max-w-2xl">
          AI-powered travel assistant using smart itinerary generation,
          budget planning, and destination recommendations.
        </p>

        {/* AI Box */}
        <div className="mt-12 bg-white p-8 rounded-3xl shadow-2xl w-[700px]">

          <input
            className="w-full p-4 border rounded-xl text-lg"
            placeholder="Enter destination (Penang, Langkawi, Kuala Lumpur)"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={handleAsk}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 transition duration-300 text-white rounded-xl w-full text-lg"
          >
            Ask AI
          </button>

          <div className="mt-6 text-left">

            {
              loading ? (

                <p className="text-blue-700 font-bold text-lg">
                  AI is planning your trip...
                </p>

              ) : (

                answer && (

                  <div className="space-y-6">

                    {/* Weather */}
                    <div className="bg-blue-100 p-6 rounded-3xl shadow-xl">

                      <h2 className="text-2xl font-bold mb-4 text-black">
                        Weather
                      </h2>

                      <p>Temperature: {answer?.weather?.temperature}</p>
                      <p>Condition: {answer?.weather?.condition}</p>
                      <p>Humidity: {answer?.weather?.humidity}</p>

                    </div>

                    {/* Budget */}
                    <div className="bg-green-100 p-6 rounded-3xl shadow-xl">

                      <h2 className="text-2xl font-bold mb-4 text-black">
                        Budget Breakdown
                      </h2>

                      <p>Hotel: RM {answer?.budget?.hotel}</p>
                      <p>Food: RM {answer?.budget?.food}</p>
                      <p>Transport: RM {answer?.budget?.transport}</p>
                      <p>Activities: RM {answer?.budget?.activities}</p>

                    </div>

                    {/* Hotels */}
                    <div className="bg-yellow-100 p-6 rounded-3xl shadow-xl">

                      <h2 className="text-2xl font-bold mb-4 text-black">
                        Recommended Hotels
                      </h2>

                      {
                        answer?.hotels?.map((hotel, index) => (
                          <p key={index}>• {hotel}</p>
                        ))
                      }

                    </div>

                    {/* Foods */}
                    <div className="bg-red-100 p-6 rounded-3xl shadow-xl">

                      <h2 className="text-2xl font-bold mb-4 text-black">
                        Local Foods
                      </h2>

                      {
                        answer?.foods?.map((food, index) => (
                          <p key={index}>• {food}</p>
                        ))
                      }

                    </div>

                    {/* Itinerary */}
                    <div className="bg-purple-100 p-6 rounded-3xl shadow-xl">

                      <h2 className="text-2xl font-bold mb-4 text-black">
                        Itinerary
                      </h2>

                      {
                        answer?.itinerary?.map((day, index) => (
                          <p key={index}>• {day}</p>
                        ))
                      }

                    </div>

                  </div>

                )

              )
            }

          </div>

        </div>

      </div>

      {/* Destination Cards */}
      <div className="mt-24 px-10">

        <h2 className="text-4xl font-bold text-white text-center mb-10">
          Popular Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Penang */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300">
          <img
  src={penangImage}
  className="w-full h-60 object-cover"
/>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-black">
                Penang
              </h3>

              <p className="mt-3 text-gray-600">
                Famous for heritage streets and amazing food.
              </p>

            </div>

          </div>

          {/* Langkawi */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300">

            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              className="w-full h-60 object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-black">
                Langkawi
              </h3>

              <p className="mt-3 text-gray-600">
                Beautiful beaches and island adventures.
              </p>

            </div>

          </div>

          {/* Kuala Lumpur */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300">

            <img
              src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07"
              className="w-full h-60 object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold text-black">
                Kuala Lumpur
              </h3>

              <p className="mt-3 text-gray-600">
                Explore modern city attractions and nightlife.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Google Maps */}
      <div className="mt-24 px-10 pb-20">

        <h2 className="text-4xl font-bold text-white text-center mb-10">
          Explore on Map
        </h2>

        <div className="rounded-3xl overflow-hidden shadow-2xl">

          <iframe
            title="Penang Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127370.24182417835!2d100.242182!3d5.354826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304ac3975128f511%3A0x40168f70e9c5e40!2sPenang!5e0!3m2!1sen!2smy!4v1710000000000"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>

      </div>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-6">

        <h2 className="text-2xl font-bold text-white">
          Smart Travel Planner
        </h2>

        <p className="mt-2 text-gray-400">
          Built with React, Tailwind CSS, FastAPI, and Google ADK
        </p>

      </footer>

    </div>

  );
}

export default App;
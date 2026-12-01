import { useEffect, useState } from "react";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function HotelDetails() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadHotels() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${BASE_URL}/api/Hotel`);
        if (!response.ok) {
          throw new Error(`Failed to load hotels (${response.status})`);
        }

        const data = await response.json();
        if (isMounted) {
          setHotels(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong while loading hotels.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadHotels();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <p className="text-gray-600">Loading hotel details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold text-gray-800">Hotel Details</h1>

        {hotels.length === 0 ? (
          <p className="text-gray-500">No hotels found.</p>
        ) : (
          hotels.map((hotel) => (
            <div
              key={hotel.id}
              className="rounded-2xl border-2 border-gray-900 bg-white overflow-hidden divide-y divide-gray-800 shadow-sm mt-8"
            >
              <div className="px-5 py-3.5 text-gray-900 font-medium">
                {hotel.name}
              </div>
              <div className="px-5 py-3.5 text-gray-800">
                {hotel.address}
              </div>
              <div className="px-5 py-3.5 text-gray-800">
                City: {hotel.city}
              </div>
              <div className="px-5 py-3.5 text-gray-800">
                Contact: {hotel.contact}
              </div>
              <div className="px-5 py-3.5 text-gray-800">
                Total Rooms: {hotel.roomCount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
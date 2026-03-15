import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Clock, MapPin, Navigation, Info, ShieldCheck, Soup, Camera } from 'lucide-react'
import { motion } from 'framer-motion'
import MapContainer from '../components/MapContainer'

const ItineraryView = () => {
  const { id } = useParams()
  const [activeDay, setActiveDay] = useState(1)
  const [itinerary, setItinerary] = useState(null)

  // Mock data for demo
  useEffect(() => {
    setItinerary({
      trip_id: id,
      destination: "Paris, France",
      days: [
        {
          day: 1,
          activities: [
            { time: "09:00 AM", place: "Eiffel Tower", duration: "2 hours", transport: "Metro Line 6", icon: <Camera className="w-4 h-4" /> },
            { time: "11:30 AM", place: "Walk along Seine River", duration: "1.5 hours", transport: "Walking", icon: <Navigation className="w-4 h-4" /> },
            { time: "01:00 PM", place: "Lunch near Louvre", duration: "1 hour", transport: "Bus 72", icon: <Soup className="w-4 h-4" /> },
            { time: "02:30 PM", place: "Louvre Museum", duration: "3 hours", transport: "Walking", icon: <Info className="w-4 h-4" /> }
          ]
        },
        {
          day: 2,
          activities: [
            { time: "10:00 AM", place: "Montmartre", duration: "2 hours", transport: "Metro Line 2" },
            { time: "12:30 PM", place: "Sacre-Coeur Basilica", duration: "1 hour", transport: "Walking" }
          ]
        }
      ]
    })
  }, [id])

  if (!itinerary) return <div className="p-8">Loading...</div>

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side: Itinerary Details */}
        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-4xl font-bold font-heading">{itinerary.destination}</h2>
            <div className="flex gap-2">
              {itinerary.days.map(d => (
                <button
                  key={d.day}
                  onClick={() => setActiveDay(d.day)}
                  className={`px-5 py-2 rounded-xl font-bold transition-all ${
                    activeDay === d.day ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Day {d.day}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {itinerary.days.find(d => d.day === activeDay)?.activities.map((activity, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-3xl flex items-start gap-6 hover:shadow-lg transition-shadow border-none shadow-sm"
              >
                <div className="bg-primary-50 p-4 rounded-2xl text-primary-600">
                  {activity.icon || <MapPin className="w-6 h-6" />}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{activity.place}</h3>
                    <span className="text-sm font-semibold bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {activity.time}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm">Duration: {activity.duration}</p>
                  <div className="pt-4 flex items-center gap-4 border-t border-slate-100 mt-4">
                    <span className="text-xs font-bold text-primary-600 uppercase tracking-wider flex items-center gap-1">
                      <Navigation className="w-3 h-3" /> {activity.transport}
                    </span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Safety Tip: Watch your bags
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Map & Extra Info */}
        <div className="w-full md:w-96 space-y-6">
          <MapContainer itinerary={itinerary} />
          
          <div className="glass p-6 rounded-3xl space-y-4">
            <h4 className="font-bold flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary-500" /> Local Recommendations
            </h4>
            <div className="space-y-3">
              <RecommendationItem name="Le Comptoir du Relais" type="Restaurant" rating="4.5" />
              <RecommendationItem name="Café de Flore" type="Café" rating="4.7" />
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4">
            <h4 className="font-bold">Weather Alert</h4>
            <p className="text-slate-400 text-sm">Expected light rain in the afternoon. Don't forget your umbrella!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const RecommendationItem = ({ name, type, rating }) => (
  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
    <div>
      <p className="font-semibold text-sm">{name}</p>
      <p className="text-xs text-slate-400">{type}</p>
    </div>
    <span className="text-xs font-bold bg-yellow-50 text-yellow-600 px-2 py-1 rounded-lg">
      ★ {rating}
    </span>
  </div>
)

export default ItineraryView

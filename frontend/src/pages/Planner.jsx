import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar, DollarSign, Heart, Users, ChevronRight, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

const Planner = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: 'mid-range',
    interests: [],
    travelType: 'solo'
  })

  const interestsOptions = ['Nature', 'Food', 'Culture', 'Nightlife', 'Shopping', 'Adventure']
  const travelTypes = [
    { id: 'solo', label: 'Solo', icon: <User className="w-4 h-4" /> },
    { id: 'couple', label: 'Couple', icon: <Users className="w-4 h-4" /> },
    { id: 'family', label: 'Family', icon: <Users className="w-4 h-4" /> },
    { id: 'friends', label: 'Friends', icon: <Users className="w-4 h-4" /> }
  ]

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const response = await axios.post('/api/trips/generate', {
        destination: formData.destination,
        start_date: formData.startDate,
        end_date: formData.endDate,
        budget: formData.budget,
        interests: formData.interests,
        travel_type: formData.travelType
      })
      navigate(`/itinerary/${response.data.trip_id}`)
    } catch (error) {
      console.error("Failed to generate trip", error)
      // Mock for demo if backend isn't running
      navigate('/itinerary/1')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold font-heading">Where to next?</h2>
        <p className="text-slate-500">Fill in the details and we'll handle the rest.</p>
      </div>

      <div className="glass p-8 rounded-3xl shadow-xl">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary-500" /> Destination
                </label>
                <input 
                  type="text"
                  placeholder="e.g. Paris, Tokyo, Bali"
                  className="w-full px-5 py-4 rounded-2xl border-none bg-slate-100 focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  value={formData.destination}
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary-500" /> Start Date
                  </label>
                  <input 
                    type="date"
                    className="w-full px-5 py-4 rounded-2xl border-none bg-slate-100 outline-none"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary-500" /> End Date
                  </label>
                  <input 
                    type="date"
                    className="w-full px-5 py-4 rounded-2xl border-none bg-slate-100 outline-none"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={() => setStep(2)}
                disabled={!formData.destination || !formData.startDate}
                className="w-full bg-primary-600 text-white py-4 rounded-2xl font-bold hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                Next <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Heart className="w-4 h-4 text-primary-500" /> Interests
                </label>
                <div className="flex flex-wrap gap-3">
                  {interestsOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => handleInterestToggle(option)}
                      className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                        formData.interests.includes(option)
                        ? 'bg-primary-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary-500" /> Travel Type
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {travelTypes.map(type => (
                    <button
                      key={type.id}
                      onClick={() => setFormData({...formData, travelType: type.id})}
                      className={`flex flex-col items-center gap-2 p-4 rounded-2xl text-sm font-medium transition-all ${
                        formData.travelType === type.id
                        ? 'bg-primary-50 border-2 border-primary-500 text-primary-600'
                        : 'bg-slate-50 border-2 border-transparent text-slate-500'
                      }`}
                    >
                      {type.icon}
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="w-1/3 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200"
                >
                  Back
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-2/3 bg-primary-600 text-white py-4 rounded-2xl font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Itinerary'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Planner

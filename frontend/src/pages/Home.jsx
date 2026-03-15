import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, Compass, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 animate-fade-in">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl space-y-4"
      >
        <h1 className="text-6xl font-bold tracking-tight text-slate-900 sm:text-7xl font-heading">
          Travel Smarter with <span className="text-primary-600">AI</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Your personal travel assistant. Generate perfect day-by-day itineraries 
          tailored to your interests and budget in seconds.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Link 
          to="/planner" 
          className="group flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-200"
        >
          <span>Start Planning</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl w-full">
        <FeatureCard 
          icon={<MapPin className="text-primary-600" />}
          title="Curated Places"
          description="Discover hidden gems and top landmarks fetched from global databases."
        />
        <FeatureCard 
          icon={<Calendar className="text-primary-600" />}
          title="Optimized Timing"
          description="Every minute planned for efficiency, from opening hours to travel times."
        />
        <FeatureCard 
          icon={<Compass className="text-primary-600" />}
          title="Smart Routes"
          description="Clustered attractions and visual maps to make navigation effortless."
        />
      </div>
    </div>
  )
}

const FeatureCard = ({ icon, title, description }) => (
  <div className="glass p-8 rounded-3xl space-y-4 text-left hover:border-primary-200 transition-colors">
    <div className="bg-primary-50 w-12 h-12 flex items-center justify-center rounded-2xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </div>
)

export default Home

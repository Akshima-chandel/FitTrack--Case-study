"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { LoginSection } from "@/components/login-section"
import { DashboardSection } from "@/components/dashboard-section"
import { ActivitiesSection } from "@/components/activities-section"
import { FeedbackSection } from "@/components/feedback-section"

export default function FitnessTracker() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("dashboard")

  const handleLogin = () => {
    setIsLoggedIn(true)
    setActiveSection("dashboard")
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  if (!isLoggedIn) {
    return <LoginSection onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-4 py-8">
        {activeSection === "dashboard" && <DashboardSection />}
        {activeSection === "activities" && <ActivitiesSection />}
        {activeSection === "feedback" && <FeedbackSection />}
      </main>
    </div>
  )
}

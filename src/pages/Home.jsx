import React from 'react'
import About from './About'
import Security from './Security'
import Testimonials from './Testimonials'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">
                <div className="text-center">
                    <h1 className="text-6xl md:text-8xl font-bold text-black">
                        Question
                        <span className="block font-normal text-blue-600 mt-2">Anything</span>
                    </h1>

                    <p className="mt-8 text-gray-600 text-lg max-w-2xl mx-auto text-center">
                        Your AI research and study partner. Chat with documents, generate questions, 
                        and unlock insights from your PDFs instantly.
                    </p>

                    <button className="mt-8 px-8 py-4 bg-black text-white text-lg font-medium rounded-2xl hover:bg-gray-800 transition-colors cursor-pointer">
                        Try FlatbookAI Free
                    </button>
                </div>
            </div>

            {/* Components Sections */}
            <div className="space-y-24">
                <About />
                <Security />
                <Testimonials />
                <Footer />
            </div>
        </div>
    )
}

export default Home
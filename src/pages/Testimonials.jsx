import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Chettri",
      role: "Medical Student",
      content: "Flatbook revolutionized how I study for exams. Being able to chat with my textbooks and generate practice questions saved me hours of preparation time!",
      image: "/avatar1.jpg",
    },
    {
      name: "Roman Thapa",
      role: "Engineering Student",
      content: "The AI question generation feature helped me master complex engineering concepts. It's like having a personal tutor available 24/7!",
      image: "/avatar2.png",
    },
    {
      name: "Sangrila KC",
      role: "Research Scholar",
      content: "Flatbook's document analysis saved me weeks of research work. I can now quickly extract insights from dozens of research papers.",
      image: "/avatar3.png",
    },
     {
      name: "Roman Thapa",
      role: "Engineering Student",
      content: "The AI question generation feature helped me in my assignments. It's like having a personal tutor available 24/7!",
      image: "/avatar4.png",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-semibold text-gray-900 mb-4">What people are saying</h1>
        <p className="text-gray-600 text-2xl">Trusted by students and professionals</p>
      </div>

      {/* Simple Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white rounded-lg p-6 border border-gray-700 cursor-pointer hover:bg-gray-100">
            <div className="flex items-center mb-4">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h3 className="font-semibold text-gray-950 text-left">{testimonial.name}</h3>
                <p className="text-gray-500 text-sm text-left">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-gray-700 text-left">"{testimonial.content}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials
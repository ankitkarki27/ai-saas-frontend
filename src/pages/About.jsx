import React from 'react'

const About = () => {
  const Abouts = [
  {
    
    title: "Upload your PDFs and Documents",
    description: "Simply upload your PDFs, Word documents, text files, and other supported formats. Flatbook instantly processes your content, making it ready for intelligent conversations and question-answering.",
    Image: "/image.png",
  },
  {
    title: "Chat with your documents",
    description: "Ask questions, get summaries, and have natural conversations with your uploaded documents. Flatbook's AI understands context and provides accurate answers based on your specific content.",
    Image: "/image.png",
  },
  {
    title: "Generate smart questions",
    description: "Automatically create relevant questions from your documents to test understanding, prepare for exams, or explore content more deeply. Perfect for students, researchers, and professionals.",
    Image: "/image.png",
  },
  {
    title: "Get instant insights",
    description: "Quickly extract key information, identify main topics, and uncover hidden connections within your documents. Save hours of manual reading and analysis.",
    Image: "/image.png",
  }
]
  return (
      // <div className="max-w-6xl mx-auto px-4 mt-12 sm:px-6 lg:px-8 mb-4">
        <div className="max-w-6xl mx-auto px-1 py-2">
        <h1 className='text-4xl font-normal'>Your AI-Powered Study Partner</h1>

        <div className="mt-8"> 
          {Abouts.map((about, index) => (
            <div key={index} className="mt-12 flex flex-col md:flex-row items-center md:items-start md:space-x-6 border-b-blue-400 pb-2" >
              
              <div className="mt-4 md:mt-0 md:ml-4 text-center md:text-left">
                <h2 className="text-2xl font-semibold overflow-wrap">{about.title}</h2>
                <p className="mt-2 text-gray-600 text-lg">{about.description}</p>
              </div>
              <img src={about.Image} alt={about.title} className="w-96 h-64 md:w-[500px] md:h-[300px] rounded-lg shadow-md" />
            </div>
          ))}
        </div>

      </div>
  )
}

export default About
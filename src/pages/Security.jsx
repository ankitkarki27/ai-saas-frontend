import React from 'react'

const Security = () => {
    return (
        <div className="mt-16 max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center mb-2">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Your data stays yours. Always.
                </h1>
                
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    We believe in complete privacy. Your documents, conversations, and data are never stored, shared, or used for training our AI models.
                </p>
            </div>

            <div className="flex justify-center">
                <img 
                    src="/privacy.png" 
                    alt="Security and Privacy Illustration" 
                    className="w-full max-w-md" 
                />
            </div>
        </div>
    )
}

export default Security
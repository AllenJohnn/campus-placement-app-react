import React from 'react'

const Home = () => {
  const handleContinue = () => {
    console.log('Continue button clicked')
  }

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-white px-4">
      <h1 className="mb-6 font-mono text-xl tracking-tight text-gray-900 sm:text-2xl">
        campus-placement-app-react
      </h1>

      <button
        onClick={handleContinue}
        className="rounded-md bg-black px-5 py-2 text-xs font-medium tracking-wide text-white transition-all duration-200 hover:bg-gray-800 active:scale-95"
      >
        Continue
      </button>
    </div>
  )
}

export default Home
import React from 'react'
import DestinationCard from '../DestCard/DestinationCard.jsx'
import ServicesCard from '../OurServices/OurServicecard.jsx'
import ClientCard from '../Client/ClientCard.jsx';


export default function Home() {
  return (
    <>
    <div className="relative h-screen bg-cover bg-center" style={{backgroundImage: "url('https://wallpaperaccess.com/full/408066.jpg')"}}>
      <div className="absolute inset-0  flex flex-col items-center justify-center text-white bg-black/40 p-4"> 
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">Explore the World with Us</h1>
        <p className="text-lg md:text-2xl mb-6">Discover amazing destinations, plan your trips, and create unforgettable memories with our travel app</p>
        <button className=" border-4 border-white text-white
         rounded-full hover:bg-gray-600 hover:text-white font-bold py-2 px-4 ">
          Get Started
        </button>
      </div>
    </div>
    <div className="m-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

  <DestinationCard
    image="https://images.unsplash.com/photo-1537996194471-e657df975ab4"
    name="Bali, Indonesia"
    description="Explore beautiful beaches, tropical landscapes and peaceful surroundings."
  />

  <DestinationCard
    image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    name="Paris, France"
    description="Discover romantic streets, iconic landmarks and amazing culture."
  />

  <DestinationCard
    image="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    name="Hunza Valley, Pakistan"
    description="Experience breathtaking mountains and beautiful natural scenery."
  />
</div>
 <section className="py-16 px-6 bg-white">

  <h2 className="text-3xl font-bold text-center mb-10">
    Our Services
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

    <ServicesCard
      image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
      name="Flight Booking"
      description="Book your flights easily and enjoy a comfortable journey."
    />

    <ServicesCard
      image="https://images.unsplash.com/photo-1566073771259-6a8506099945"
      name="Hotel Reservations"
      description="Find comfortable hotels and the best places to stay."
    />

    <ServicesCard
      image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"
      name="Tour Packages"
      description="Explore exciting destinations with our planned tour packages."
    />

  </div>
</section>
   <ClientCard />
    </>
    
  )
}
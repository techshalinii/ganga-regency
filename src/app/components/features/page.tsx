import { ArrowRight } from 'lucide-react';

const eventData = [
  {
    tagline: "Your Big Day, Perfectly Set",
    title: "WEDDING & MARRIAGE",
    description: "Grand Ballrooms And Outdoor Lawns For Weddings And Receptions. From Intimate Ceremonies To Large Celebrations, We Offer Dedicated Planners, Custom Menus, And Stunning Backdrops By The River.",
    image: "/images/C01.jpg", // Replace with your image paths
    reverse: false,
  },
  {
    tagline: "Business In Style",
    title: "MEETINGS & CONFERENCES",
    description: "Fully Equipped Meeting Rooms And Conference Halls For Corporate Events, Seminars, And Board Meetings. High-Speed Connectivity, AV Support, And Flexible Seating For 10 To 300 Guests.",
    image: "/images/C02.jpg",
    reverse: true,
  },
  {
    tagline: "Sun, Pool, And Good Vibes",
    title: "POOL PARTY & DAY EVENTS",
    description: "Poolside Cabanas, Daybeds, And A Dedicated Event Area For Pool Parties, Brunches, And Daytime Celebrations. DJ Setup, Bar Service, And A Relaxed Riverside Atmosphere.",
    image: "/images/C03.jpg",
    reverse: false,
  },
];

    const FeaturesPage = () => {
  return (
    <section className="bg-[#E9DCC0] py-16 px-4 md:px-10 font-serif">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-2 mb-2">
           <div className="h-px w-8 bg-black"></div>
           <h2 className="text-2xl font-semibold tracking-widest uppercase">Banquet & Events</h2>
           <div className="h-px w-8 bg-black"></div>
        </div>
        <h3 className="text-xl font-medium text-gray-800">From Weddings And Conferences To Pool Parties And Private Dinners</h3>
        <p className="text-sm text-gray-600 mt-1">Host Your Next Event In Spaces Designed To Impress.</p>
      </div>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto space-y-12">
        {eventData.map((event, index) => (
          <div 
            key={index} 
            className={`flex flex-col ${event.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
          >
            {/* Image Container with Shadow Effect */}
            <div className="w-full md:w-1/3 z-10 -mb-6 md:mb-0 md:-mr-10 md:ml-0 lg:-mr-16 relative">
               <div className="aspect-[4/3] relative rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                  <div className="absolute inset-0 bg-gray-200 animate-pulse"></div> {/* Placeholder */}
                  {/* <Image src={event.image} alt={event.title} fill className="object-cover" /> */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1">
                    {[1, 2, 3, 4].map((dot) => (
                      <div key={dot} className={`h-1 w-3 rounded-full ${dot === 1 ? 'bg-white' : 'bg-white/50'}`}></div>
                    ))}
                  </div>
               </div>
            </div>

            {/* Text Card */}
            <div className="w-full md:w-3/4 bg-[#F9F9F7] rounded-3xl p-8 md:p-16 md:pl-24 lg:pl-32 shadow-sm border border-white/50">
              <div className="max-w-lg">
                <div className="w-12 h-px bg-black mb-4"></div>
                <p className="text-xs uppercase tracking-widest text-gray-600 mb-1">{event.tagline}</p>
                <h4 className="text-2xl font-bold mb-4 tracking-tight">{event.title}</h4>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base mb-8">
                  {event.description}
                </p>
                <button className="flex items-center gap-2 bg-[#D9D9D9] hover:bg-gray-300 transition-colors px-6 py-2 rounded-lg text-sm font-semibold border border-gray-400">
                  Enquire Now <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesPage;
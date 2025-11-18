import { useState, useEffect } from 'react';
import { Users, Droplet, Shield, MapPin, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const heroImages = [
  'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/2131784/pexels-photo-2131784.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section className="relative h-screen mt-[120px]">
      <div className="absolute inset-0 overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Property ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition z-10"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition z-10"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-6xl font-bold mb-4 drop-shadow-lg">
            Azima Properties Limited
          </h1>
          <p className="text-3xl mb-2 text-teal-400 font-semibold">
            Rungiri, Kikuyu
          </p>
          <div className="inline-block bg-[#0a5c4a] px-8 py-4 rounded-lg mb-12">
            <span className="text-4xl font-bold">KSh 2.6M</span>
            <span className="text-xl ml-2">per plot</span>
          </div>

          <div className="grid grid-cols-4 gap-8 max-w-4xl mx-auto mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full mb-3">
                <Users size={32} className="text-teal-400" />
              </div>
              <span className="text-lg font-semibold">Gated Community</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full mb-3">
                <Droplet size={32} className="text-teal-400" />
              </div>
              <span className="text-lg font-semibold">Water Available</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full mb-3">
                <Shield size={32} className="text-teal-400" />
              </div>
              <span className="text-lg font-semibold">24/7 Security</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full mb-3">
                <MapPin size={32} className="text-teal-400" />
              </div>
              <span className="text-lg font-semibold">Prime Location</span>
            </div>
          </div>

          <div className="flex gap-6 justify-center">
            <button className="bg-[#0a5c4a] hover:bg-[#084437] text-white px-8 py-4 rounded-lg font-semibold text-lg transition shadow-lg">
              View Properties
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#0a5c4a] text-white px-8 py-4 rounded-lg font-semibold text-lg transition shadow-lg">
              Schedule Site Visit
            </button>
          </div>
        </div>
      </div>

      <button className="fixed bottom-8 right-8 bg-[#0a5c4a] hover:bg-[#084437] text-white p-4 rounded-full shadow-2xl transition z-50">
        <MessageCircle size={28} />
      </button>
    </section>
  );
}

export default Hero;

import { BsArrowRight } from "react-icons/bs";

function Hero() {
  return (
    <section className="container mx-auto px-6 py-16">
      <div className="grid xl:grid-cols-3 xl:grid-rows-2 gap-10">
        {/* 🎯 Left Big Image Section */}
        <div className="xl:col-span-2 xl:row-span-2 relative overflow-hidden rounded-2xl shadow-2xl">
          <img
            src="/hero__1.webp"
            alt="Professional Laptop"
            className="w-full h-[600px] object-cover transition-transform duration-700 hover:scale-105"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black/30 flex items-center">
            <div className="text-white max-w-[500px] sm:ml-16 ml-8 space-y-5">
              <p className="text-sm uppercase tracking-widest text-gray-200">
                Power Meets Portability
              </p>
              <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight drop-shadow-lg">
                Latest Laptops for Professionals
              </h1>
              <p className="text-gray-100 text-lg font-light">
                High performance · Sleek design · Long battery life
              </p>
              <div className="text-4xl font-bold text-yellow-300">$899</div>

              <button className="mt-4 bg-green-600 hover:bg-green-700 transition-all flex items-center gap-3 px-6 py-3 rounded-full text-white text-base font-semibold shadow-md hover:shadow-lg">
                Shop Now <BsArrowRight className="text-lg" />
              </button>
            </div>
          </div>
        </div>

        {/* 💻 Right Top Small Image — Dell Laptops */}
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <img
            src="/dell.jpg"
            alt="Dell Laptop"
            className="h-[290px] w-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-start px-8 space-y-3">
            <h2 className="text-white text-3xl font-bold drop-shadow-lg">
              Dell Inspiron Series
            </h2>
            <p className="text-gray-200 text-sm">
              Reliable · Durable · Smart Design
            </p>
            <button className="bg-green-600 hover:bg-green-700 transition-all flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium shadow-md">
              Explore Now <BsArrowRight className="text-sm" />
            </button>
          </div>
        </div>

        {/* 🍎 Right Bottom Small Image — Apple Laptops */}
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <img
            src="/apple.jpg"
            alt="Apple MacBook"
            className="h-[290px] w-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-start px-8 space-y-3">
            <h2 className="text-white text-3xl font-bold drop-shadow-lg">
              Apple MacBook Air M3
            </h2>
            <p className="text-gray-200 text-sm">
              Lightweight · Superfast · Premium Build
            </p>
            <button className="bg-green-600 hover:bg-green-700 transition-all flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium shadow-md">
              View More <BsArrowRight className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

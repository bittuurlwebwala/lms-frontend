function CarouselSlide({ image, title, description, slideNumber, totalSlides }) {
    return (
        <div id={`slide${slideNumber}`} className="carousel-item relative w-full overflow-hidden bg-gray-900/40 backdrop-blur-sm">
            <div className="flex flex-col items-center justify-center gap-4 lg:gap-6 px-[14%] sm:px-[15%] py-12 sm:py-16 w-full text-center">
                
                {/* Image */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-yellow-400 rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <img 
                        src={image} 
                        className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-cover rounded-full border-2 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)] relative z-10" 
                        alt={title}
                    />
                </div>
                
                {/* Text Content */}
                <p className="text-sm sm:text-base lg:text-xl text-gray-300 leading-relaxed font-medium italic relative z-10 drop-shadow-md">
                    "{description}"
                </p>
                <div className="w-12 sm:w-16 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mt-2 lg:mt-3 mb-1"></div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent drop-shadow-lg">{title}</h3>
                
                {/* Navigation Arrows */}
                <div className="absolute flex justify-between transform -translate-y-1/2 left-2 sm:left-4 md:left-6 right-2 sm:right-4 md:right-6 top-1/2 z-20 pointer-events-none">
                    <a href={`#slide${(slideNumber == 1 ? totalSlides : (slideNumber - 1))}`} className="btn btn-circle btn-sm md:btn-md bg-gray-800/80 border-gray-600 hover:bg-yellow-500 hover:border-yellow-500 hover:text-gray-900 text-white pointer-events-auto backdrop-blur-md shadow-[0_0_10px_rgba(0,0,0,0.5)]">❮</a>
                    <a href={`#slide${(slideNumber) % totalSlides + 1}`} className="btn btn-circle btn-sm md:btn-md bg-gray-800/80 border-gray-600 hover:bg-yellow-500 hover:border-yellow-500 hover:text-gray-900 text-white pointer-events-auto backdrop-blur-md shadow-[0_0_10px_rgba(0,0,0,0.5)]">❯</a>
                </div>
            </div>
        </div>
    );
}

export default CarouselSlide;
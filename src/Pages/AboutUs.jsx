import aboutMainImage from "../Assets/Images/girl-boy-doing-exam.jpg";
import CarouselSlide from "../Components/CarouselSlide";
import { celebrities } from "../Constants/CelebrityData";
import HomeLayout from "../Layouts/HomeLayout";

function AboutUs() {

    return (
        <HomeLayout>
            <div className="relative min-h-[90vh] bg-gray-900 flex flex-col text-white pb-20 overflow-hidden">

                {/* Decorative background elements */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div className="absolute top-10 left-10 w-64 lg:w-[400px] h-64 lg:h-[400px] bg-yellow-500/10 rounded-full blur-[100px] lg:blur-[120px] pointer-events-none"></div>
                    <div className="absolute bottom-10 right-10 w-72 lg:w-[500px] h-72 lg:h-[500px] bg-cyan-600/10 rounded-full blur-[100px] lg:blur-[120px] pointer-events-none"></div>
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
                </div>

                {/* Main Content Area */}
                <div className="container mx-auto px-6 sm:px-10 lg:px-20 pt-16 lg:pt-28 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 z-10 w-full mb-16 lg:mb-24">

                    {/* Text Section */}
                    <section className="w-full lg:w-1/2 space-y-6 lg:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-xl leading-[1.1]">
                            Affordable and <br className="hidden lg:block" />
                            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                                quality education
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-gray-300 font-medium leading-relaxed max-w-2xl drop-shadow">
                            Our goal is to provide affordable and quality education to the world.
                            We provide a platform for aspiring teachers and students to share
                            their skills, creativity, and knowledge to empower each other and contribute
                            to the continuous growth and wellness of mankind.
                        </p>
                    </section>

                    {/* Image Section */}
                    <div className="w-full md:w-4/5 lg:w-1/2 flex justify-center items-center">
                        <div className="relative group perspective-1000 w-full">
                            {/* Inner dynamic glowing backdrop for the image */}
                            <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-3xl group-hover:bg-cyan-500/20 transition-all duration-1000 opacity-60 scale-[1.05]"></div>

                            <img
                                id="test1"
                                alt="about main image"
                                className="relative z-10 w-full h-auto object-cover drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)] rounded-2xl border border-white/10 transform transition-transform duration-700 hover:-translate-y-3 hover:scale-[1.02]"
                                src={aboutMainImage}
                            />
                        </div>
                    </div>
                </div>

                {/* Carousel Section */}
                <div className="w-full flex justify-center z-10 px-6 sm:px-10">
                    <div className="carousel w-full sm:w-[85%] md:w-3/4 lg:w-[60%] xl:w-1/2 m-auto rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 relative group">
                        <div className="absolute inset-0  bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-50 z-10 pointer-events-none"></div>
                        {celebrities && celebrities.map(celebrity => (<CarouselSlide
                            {...celebrity}
                            key={celebrity.slideNumber}
                            totalSlides={celebrities.length}
                        />))}
                    </div>
                </div>

            </div>
        </HomeLayout>
    );
}


export default AboutUs;
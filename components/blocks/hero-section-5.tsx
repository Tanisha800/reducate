import { GraduationCap, BookOpen, Users, Award } from "lucide-react";

export function HeroSection() {
    const features = [
        { title: "Expert Faculty", desc: "Learn from industry experts and thought leaders.", icon: GraduationCap },
        { title: "Industry Programs", desc: "Programs designed to build real-world skills.", icon: BookOpen },
        { title: "Global Community", desc: "Join a diverse community of future innovators.", icon: Users },
        { title: "Career Support", desc: "100% placement assistance and career guidance.", icon: Award },
    ];

    return (
        <main className="overflow-x-hidden bg-slate-50 pt-20 pb-12 lg:pt-24 lg:pb-16">
            <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Hero Carousel Container */}
                <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-[21/9] overflow-hidden rounded-[2rem] shadow-xl border border-black/10 bg-white">
                    
                    {/* Video Background */}
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="absolute inset-0 size-full object-cover scale-[1.03]"
                    >
                        <source
                            src="https://res.cloudinary.com/dhme0iqd4/video/upload/f_auto,q_auto/v1779046864/Screen_Recording_May_17_2026_1_qtc5r1.mp4"
                            type="video/mp4"
                        />
                    </video>
                </div>

                {/* Features Cards */}
                <div className="mt-5 lg:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {features.map((feature, i) => (
                        <div key={i} className="flex items-start p-5 lg:p-6 bg-white rounded-[1.25rem] border border-black/5 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                            <div className="flex-shrink-0 text-[#fbbc04] mr-3 mt-0.5">
                                <feature.icon className="w-7 h-7" strokeWidth={1.5} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-[15px] mb-1">{feature.title}</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </section>
        </main>
    )
}








"use client";

import { TimelineContent } from "@/components/ui/timeline-aniamtion";
import Image from "next/image";
import { useRef } from "react";

const testimonials = [
    {
        name: "Sumit Khurana",
        role: "B.Com - General Manager, Ahmedabad Mirror & NavGujarat Samay",
        image:
            "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=687&auto=format&fit=crop",
        quote:
            "My education at JG has been instrumental in shaping my career. The comprehensive academic program and exceptional faculty provided me with a solid grounding in my chosen field of study.",
    },
    {
        name: "Jigardan Gadhvi",
        role: "Celebrity Singer",
        image:
            "https://images.unsplash.com/photo-1512485694743-9c9538b4e6e0?q=80&w=687&auto=format&fit=crop",
        quote:
            "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty were mentors who supported and guided us throughout our academic journey.",
    },
    {
        name: "Parth Rupareliya",
        role: "Art Director",
        image:
            "https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=1021&auto=format&fit=crop",
        quote:
            "My time at JG was one of the most fulfilling and life-changing experiences. The programme helped me build a strong foundation and equipped me with the skills needed to succeed.",
    },
    {
        name: "Parth Raval",
        role: "Creative Producer, Colors Gujarati, Viacom18",
        image:
            "https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=687&auto=format&fit=crop",
        quote:
            "The demanding academic programme and practical learning through internships gave me invaluable hands-on experience that continues to help me in my career.",
    },
    {
        name: "Yatendra Sinh Joddha",
        role: "BCA - Technical Lead, Tata Consultancy Services",
        image:
            "https://images.unsplash.com/photo-1740102074295-c13fae3e4f8a?q=80&w=687&auto=format&fit=crop",
        quote:
            "The BCA programme provided me with a strong foundation in IT and helped me apply my knowledge in real-world scenarios. The learning at JG remains invaluable.",
    },

    {
        name: "Shrushti Raval",
        role: "BBA - Recruitment Consultant, United HR Solutions Pvt. Ltd.",
        image:
            "https://images.unsplash.com/photo-1590086782957-93c06ef21604?q=80&w=687&auto=format&fit=crop",
        quote:
            "My time at JG enriched my life in many ways. The supportive faculty challenged us to think critically and work collaboratively—skills that have been invaluable.",
    },
];

function Testimonials() {
    const testimonialRef = useRef<HTMLDivElement>(null);

    const revealVariants = {
        visible: (i: number) => ({
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transition: {
                delay: i * 0.4,
                duration: 0.5,
            },
        }),
        hidden: {
            filter: "blur(10px)",
            y: -20,
            opacity: 0,
        },
    };

    const cardClasses = [
        "bg-primaryColor text-black",
        "bg-indigo-600 text-white",
        "bg-[#111111] text-white",
        "bg-[#111111] text-white",
        "bg-[#111111] text-white",
        "bg-indigo-600 text-white",
        "bg-primaryColor text-black",
    ];

    return (
        <main className="w-full bg-white">
            <section
                className="relative h-full container text-black mx-auto rounded-lg py-14 bg-white"
                ref={testimonialRef}
            >
                <article className="max-w-screen-md mx-auto text-center space-y-2">
                    <TimelineContent
                        as="h1"
                        className="xl:text-5xl text-5xl font-semibold text-slate-700"
                        animationNum={0}
                        customVariants={revealVariants}
                        timelineRef={testimonialRef}
                    >
                        Student Testimonials
                    </TimelineContent>

                    <TimelineContent
                        as="p"
                        className="mx-auto text-gray-500"
                        animationNum={1}
                        customVariants={revealVariants}
                        timelineRef={testimonialRef}
                    >
                        Hear from our successful alumni and discover how JG helped shape
                        their professional journeys.
                    </TimelineContent>
                </article>

                <div className="lg:grid lg:grid-cols-3 gap-2 flex flex-col w-full lg:py-10 pt-10 pb-4 lg:px-10 px-4">
                    {testimonials.map((testimonial, index) => (
                        <TimelineContent
                            key={testimonial.name}
                            animationNum={index}
                            customVariants={revealVariants}
                            timelineRef={testimonialRef}
                            className={`flex flex-col justify-between relative overflow-hidden rounded-lg border border-gray-200 p-5 ${cardClasses[index % cardClasses.length]
                                }`}
                        >
                            {(index === 0 || index === 6) && (
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
                            )}

                            <article className="relative z-10 mt-auto">
                                <p className="text-sm leading-6">&quot;{testimonial.quote}&quot;</p>

                                <div className="flex justify-between items-end pt-5 gap-4">
                                    <div>
                                        <h2 className="font-semibold lg:text-xl text-lg">
                                            {testimonial.name}
                                        </h2>
                                        <p className="lg:text-base text-sm opacity-90">
                                            {testimonial.role}
                                        </p>
                                    </div>

                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        width={200}
                                        height={200}
                                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                                    />
                                </div>
                            </article>
                        </TimelineContent>
                    ))}
                </div>

                <div className="absolute border-b-2 border-[#e6e6e6] bottom-4 h-16 z-[2] md:w-full w-[90%] md:left-0 left-[5%]">
                    <div className="container mx-auto w-full h-full relative before:absolute before:-left-2 before:-bottom-2 before:w-4 before:h-4 before:bg-white before:shadow-sm before:border before:border-gray-300 after:absolute after:-right-2 after:-bottom-2 after:w-4 after:h-4 after:bg-white after:shadow-sm after:border after:border-gray-300"></div>
                </div>
            </section>
        </main>
    );
}

export default Testimonials;
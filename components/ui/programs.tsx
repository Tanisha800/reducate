

export default function Program() {
  const programSections = [
    {
      title: "Undergraduate",
      description: "Industry-focused bachelor's and integrated management programmes.",
      programs: [
        "BBA – 3 years, 6 semesters",
        "BBA (Hons) – 4 years, 8 semesters",
        "iMBA – 5 years, 10 semesters",
        "iMBA – Aviation, Hospitality & Travel",
      ],
      image:
        "https://jguni.in/images/ug-programmes.jpg",
    },
    {
      title: "Postgraduate",
      description: "Advanced master's programmes designed for global business careers.",
      programs: [
        "MBA – 2 years, 4 semesters",
        "Masters in International Trade & Finance – 2 years, 4 semesters",
        "Masters in Aviation, Hospitality & Travel",
      ],
      image:
        "https://jguni.in/images/pg-programmes.jpg",
    },
    {
      title: "Doctoral & Certificate Courses",
      description: "Research opportunities and short-term certifications in emerging technologies.",
      programs: [
        "Doctoral: Commerce",
        "Doctoral: Management",
        "Doctoral: Computing",
        "Doctoral: Interdisciplinary",
        "Doctoral: Law",
      ],
      image:
        "https://jguni.in/images/phd-programmes.jpg",
    },
  ];

  return (
    <section className="w-full py-16">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl font-semibold">Academic Programmes</h1>
        <p className="text-sm text-slate-500 mt-2">
          Explore undergraduate, postgraduate, doctoral, and certificate
          programmes designed to prepare you for leadership and innovation.
        </p>
      </div>

      <div className="flex flex-wrap items-start justify-center gap-10">
        {programSections.map((section) => (
          <div
            key={section.title}
            className="max-w-80 hover:-translate-y-0.5 transition duration-300"
          >
            <img
              className="rounded-xl"
              src={section.image}
              alt={section.title}
            />

            <h3 className="text-base font-semibold text-slate-700 mt-4">
              {section.title}
            </h3>

            <p className="text-sm text-slate-600 mt-1">
              {section.description}
            </p>

            <ul className="mt-3 space-y-1 text-sm text-slate-600 list-disc list-inside">
              {section.programs.map((program) => (
                <li key={program}>{program}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

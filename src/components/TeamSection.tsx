const TeamSection = () => {
  const teamMembers = [
    {
      name: "Kennedy Gabriel",
      role: "CEO & Lead Developer",
    },
    {
      name: "Erete Mitchell",
      role: "UI/UX Designer",
    },
    {
      name: "Emiola Amusu",
      role: "Full Stack Developer",
    },
    {
      name: "Effiong Bright",
      role: "Project Manager",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Meet the Team</h2>
        <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
          Our talented team of designers and developers are passionate about creating exceptional digital experiences
        </p>

        <div className="mb-16 max-w-4xl mx-auto">
          <blockquote className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-6">
            "Innovation is at the heart of everything we do. We believe that every client deserves a digital solution
            that not only meets their needs but exceeds their expectations. Our commitment to excellence and client
            satisfaction drives us to constantly push the boundaries of what's possible."
          </blockquote>
          <cite className="text-green-600 font-semibold text-lg">- Kennedy</cite>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamSection

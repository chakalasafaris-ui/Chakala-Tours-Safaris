import React from 'react';

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: 'Gideon Mushambu',
      role: 'General Manager',
      image: 'https://lh3.googleusercontent.com/d/1cri_nLlt8DduGL5P1M0g0Ghc8PEQ6yz1',
      bio: 'Gideon oversees the daily operations of the company, driving growth and ensuring clients receive exceptional travel experiences.',
      objectPosition: 'object-top'
    },
    {
      name: 'Gilbert Ochieng',
      role: 'Operations Manager',
      image: 'https://lh3.googleusercontent.com/d/15GHOneW4OoByWPbquzMqIUXiZRovujS2',
      bio: 'With over 5 years of experience, Gilbert oversees all operations to ensure your safari runs perfectly.'
    },
    {
      name: 'Tom Bakka',
      role: 'Liaison & Logistics Manager',
      image: 'https://lh3.googleusercontent.com/d/13oSBTYxHevsHZxYS8i3oEQQtK2C-ayVz',
      bio: 'Tom coordinates partnerships, reservations and travel operations, ensuring seamless safari execution between stakeholders, 3rd party suppliers, clients, and field teams.'
    },
    {
      name: 'Sandra Ariye',
      role: 'Quality Assurance and Quality Control Manager',
      image: 'https://lh3.googleusercontent.com/d/1vs6RGv-Kmzg19FwF6UPBc_H2BgDNuVEk',
      bio: 'Sandra develops data-driven monitoring systems ensuring quality standards, regulatory compliance, and exceptional safari service delivery that consistently meets customer expectations.',
      objectPosition: 'object-top'
    },
    {
      name: 'Sulaiman Lukwago',
      role: 'Marketing Supervisor',
      image: 'https://lh3.googleusercontent.com/d/15mrLJDBkBwEhK4VWlBctEeItNJFLwVdv',
      bio: 'Sula is responsible for developing and executing strategic and comprehensive marketing initiatives that promote the company’s safari packages, travel experiences, and brand identity.'
    },
    {
      name: 'Grace Mulungi',
      role: 'Travel Consultant',
      image: 'https://lh3.googleusercontent.com/d/1VvqZrqQ2Lw3haUC8jCepk9eiS_N0AEW-',
      bio: 'Grace guides clients and designs tailored travel itineraries, delivering exceptional safari experiences that enhance customer satisfaction and drive business growth.'
    }
  ];

  return (
    <section id="team" className="py-20 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-white mb-4">Meet Our Team</h2>
          <div className="h-1 w-20 bg-safari-500 mx-auto rounded-full mb-6"></div>
          <p className="text-stone-600 dark:text-stone-300 max-w-2xl mx-auto text-lg">
            The passionate experts dedicated to making your East African safari dreams a reality.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white dark:bg-stone-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group w-full md:w-72">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${member.objectPosition || 'object-center'}`}
                />
                <div className="absolute inset-0 bg-safari-600/0 group-hover:bg-safari-600/10 transition-colors duration-300"></div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-safari-600 dark:text-safari-400 font-medium text-xs sm:text-sm mb-3 uppercase tracking-wide h-10 flex items-center justify-center leading-tight">{member.role}</p>
                <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
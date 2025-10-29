
import React from 'react';
import { AiIcon, RoboticsIcon, AutomationIcon, ElectronicsIcon, AerospaceIcon, DefenceIcon } from './Icons';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-vonatic-secondary p-8 rounded-lg shadow-lg hover:shadow-vonatic-primary/20 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
    <div className="text-vonatic-primary mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold font-display mb-2 text-white">{title}</h3>
    <p className="text-vonatic-gray leading-relaxed">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <AiIcon />,
      title: 'Artificial Intelligence',
      description: 'Developing adaptive AI algorithms for complex decision-making and data analysis.',
    },
    {
      icon: <RoboticsIcon />,
      title: 'Robotics',
      description: 'Engineering advanced robotic systems for precision tasks in challenging environments.',
    },
    {
      icon: <AutomationIcon />,
      title: 'Automation',
      description: 'Creating intelligent automation solutions to enhance operational efficiency and safety.',
    },
    {
      icon: <ElectronicsIcon />,
      title: 'Embedded Electronics',
      description: 'Designing custom, high-performance electronics and embedded systems.',
    },
    {
      icon: <AerospaceIcon />,
      title: 'Aerospace Systems',
      description: 'Innovating in aerospace systems, from avionics to unmanned aerial vehicles.',
    },
    {
      icon: <DefenceIcon />,
      title: 'Defence Technologies',
      description: 'Providing cutting-edge technology to enhance national security and defence capabilities.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-vonatic-dark">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white">Our Specialisations</h2>
          <p className="mt-4 text-lg text-vonatic-gray">
            Our multidisciplinary research encompasses a wide range of advanced technologies, delivering solutions that push the boundaries of modern engineering.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

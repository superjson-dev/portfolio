import { SectionHeader } from "./ui/SectionHeader";

import { Code2, Server, Cloud, BlocksIcon } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <SectionHeader title="About" highlighted="Me" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Code2,
              title: "Frontend Development",
              description:
                "Building responsive, user-friendly, and high-performance interfaces using React, Vue.js, Angular, and Next.js. With a strong focus on UI/UX, I implement modern design systems and frameworks such as Tailwind CSS and Ant Design, ensuring seamless experiences across devices",
            },
            {
              icon: Server,
              title: "Backend Development",
              description:
                "Developing robust and scalable APIs, microservices, and enterprise-grade platforms using Node.js, Django, ASP.NET Core, and Laravel. I’m experienced with SQL and NoSQL databases (PostgreSQL, MySQL, MongoDB, Oracle) and cloud environments like AWS, Azure, and GCP.",
            },
            {
              icon: Cloud,
              title: "CRM & eCommerce Solutions",
              description:
                "developing CRM platforms (HubSpot, Creatio) and eCommerce stores (Shopify, WordPress, Webflow). From theme customization to automation of workflows and conversion optimization, I help businesses scale online efficiently",
            },
            {
              icon: BlocksIcon,
              title: "Blockchain Engineering",
              description:
                "Implementing DApps, smart contracts, and DeFi protocols, including token development, wallet integrations, staking, lending/borrowing strategies, and decentralized exchanges (Uniswap V2/V3, Curve Finance). I also integrate smart contracts (Solidity, Ethereum) with frontends built in Next.js + TypeScript",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-black p-6 rounded-xl border border-green-900/30 hover:border-green-500/50 transition-all duration-300 flex flex-col"
            >
              <div className="bg-green-900/20 p-4 rounded-lg self-start mb-4">
                <item.icon size={32} className="text-green-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-green-400">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 bg-black p-6 rounded-xl border border-green-900/30">
          <p className="text-gray-300 mb-4">
            I’m a Full-Stack Developer with over 10 years of experience in web, mobile, and blockchain development. From rebuilding legacy systems with MERN to creating custom real estate and eCommerce platforms, I bring end-to-end expertise — from concept and design to deployment and ongoing optimization.
          </p>
          <p className="text-gray-300">
            With a strong foundation in frontend, backend, and emerging blockchain technologies, I aim to deliver high-quality, scalable solutions that meet both technical and business goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

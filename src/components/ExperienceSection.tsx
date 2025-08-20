import {
  Code2,
  Cloud,
  BlocksIcon,
  TowerControlIcon,
  PhoneCallIcon,
  UniversityIcon

} from "lucide-react";
import { SectionHeader } from './ui/SectionHeader';
import { ExperienceItem } from './ui/ExperienceItem';

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <SectionHeader title="Work" highlighted="Experience" />
        <div className="space-y-8">
          <ExperienceItem
            title="Software Engineer"
            company=""
            period="Mar 2016 – Aug 2020"
            location="Remote"
            icon={TowerControlIcon}
            projects={[
              {
                name: "Global NTT",
                tech: [],
                description: [
                  "Evaluated quality of assigned projects that will be delivered.",
                  "Communicated major status of projects QA personnel and customer in a timely manner.",
                  "Performed initial client assessment and analysis to begin research process.",
                ],
                link: "https://www.global.ntt/",
              }
            ]}
          />
          <ExperienceItem
            title="Mobile Developer"
            company=""
            period="March 2017 – May 2019"
            location="Remote"
            icon={PhoneCallIcon}
            projects={[
              {
                name: "IDEEZA",
                tech: ["React Native", "Redux Toolkit", "Context API", "Axios"],
                description: [
                  "Developed high-performance native mobile applications using React Native and Flutter to deliver seamless user experiences.",
                  "Collaborated with cross-functional teams to design, implement, and optimize features for diverse ap projects.",
                  "Conducted thorough testing and debugging to aintain high code quality and reduce app crashes",
                  "Delivered projects on time, meeting client expectations and enhancing user satisfaction.",
                ],
                link: "https://www.ideeza.com/",
              },
            ]}
          />
          <ExperienceItem
            title="Web Developer"
            company=""
            period="May 2019 – Aug 2020"
            location="Remote"
            icon={Code2}
            projects={[
              {
                name: "Atlas Jewelry Co",
                tech: ["MongoDB", "Express.js", "React.js", "Node.js", "AWS"],
                description: [
                  "Rebuilt legacy codebase using the MERN stack (MongoDB, Express.js, React.js, Node.js), resulting in a 50% faster load time and a measurable increase in user engagement.",
                  "Developed responsive, mobile-first UI components to improve accessibility and reach, especially among mobile shoppers.",
                  "Implemented dynamic filtering, product recommendation systems, and cart persistence to streamline the eCommerce experience.",
                  "Deployed applications on AWS EC2 and S3 with CloudFront CDN integration, ensuring scalability, uptime, and security.",
                ],
                link: "https://atlasjewelryco.com/",
              },
            ]}
          />
          <ExperienceItem
            title="CRM & Full Stack Developer"
            company=""
            period="Aug 2020 – Aug 2021"
            location="Remote"
            icon={Cloud}
            projects={[
              {
                name: "Accenture",
                tech: ["CRM", "REST Api", "Webhooks"],
                description: [
                  "Developed and customized enterprise-level CRM solutions for mid-size and large clients using HubSpot CRM and Creatio (formerly bpm'online) platforms.",
                  "Automated sales and marketing workflows using HubSpot’s Workflows, Sequences, and Custom Properties, increasing lead conversion rates by 30%.",
                  "Created custom dashboards and reporting tools for pipeline visibility, integrating data from third-party platforms using REST APIs and webhooks.",
                  "Led CRM integration projects with web platforms and internal tools, ensuring real-time sync of user data, contact history, and engagement metrics.",
                  "Collaborated with business analysts and client stakeholders to define CRM architecture, user roles, and customer journey automation.",
                ],
                link: "https://accenture.com/",
              },
            ]}
          />
          <ExperienceItem
            title="Shopify Developer"
            company=""
            period="Aug 2021 – Aug 2024"
            location="Remote"
            icon={Code2}
            projects={[
              {
                name: "MoenCo Agency",
                tech: ["Shopify", "eCommerce"],
                description: [
                  "Designed and developed multiple Shopify web stores tailored to client requirements, focusing on user experience and brand consistency.",
                  "Customized Shopify themes, integrated third-party apps, and implemented custom functionalities to enhance store performance and scalability.",
                  "Delivered high-quality Shopify projects within tight deadlines, exceeding client expectations",
                ],
                link: "https://moencoethiopia.com/",
              },
            ]}
          />
          <ExperienceItem
            title="Senior Web Developer"
            company=""
            period="Aug 2022 – May 2025"
            location="Remote"
            icon={Code2}
            projects={[
              {
                name: "Sterling Edmonton",
                tech: ["Vue.js", "Laravel", "HubSpot CMS"],
                description: [
                  "Led the end-to-end development of a fully custom real estate platform using Vue.js (frontend) and Laravel (backend), supporting property listings, user accounts, and advanced search filters.",
                  "Integrated HubSpot CMS templates to create customizable landing pages for marketing teams, improving campaign deployment speed.",
                  "Collaborated closely with UX designers and stakeholders to ensure a seamless, high-converting customer experience across devices.",
                  "Maintained site performance, implemented SEO best practices, and supported ongoing feature enhancements.",
                ],
                link: "https://sterlingedmonton.com/",
              },
            ]}
          />
          <ExperienceItem
            title="Web Developer"
            company=""
            period="May 2025 – Now"
            location="Remote"
            icon={BlocksIcon}
            projects={[
              {
                name: "Freelancer, Upwork",
                tech: ["React", "Vue", "Angular", "Shopify", "WordPress", "Solidity", "Ethereum", "Next.js"],
                description: [
                  "Successfully built and delivered a wide range of websites for multiple clients across various industries, ensuring highquality and customized solutions.",
                  "Leveraged expertise in platforms such as Shopify, WordPress, Webflow, and frameworks like Vue.js, React, and Angular to create responsive, user-friendly websites.",
                  "Maintained long-term relationships with clients, achieving high ratings and repeat business through exceptional service and communication.",
                  "Built web and blockchain applications for clients in fintech and eCommerce.",
                  "Integrated smart contracts (Ethereum / Solidity) with frontends using Next.js + TypeScript.",
                ],
              },
            ]}
          />
          <ExperienceItem
            title="Bachelor of Computer Applications"
            company="National Taipei University of Education"
            period="2011 – 2015"
            location="Taipei, Taiwan"
            icon={UniversityIcon}
            projects={[]}
          />
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
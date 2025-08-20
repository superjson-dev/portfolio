import { SectionHeader } from "./ui/SectionHeader";
import { TechTag } from "./ui/TechTag";

import { Code2, Server, Database, Cloud, BlocksIcon } from "lucide-react";
const SkillSection = () => {
  return (
    <section id="skills" className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <SectionHeader title="Technical" highlighted="Skills" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Frontend",
              icon: Code2,
              skills: [
                "React",
                "Vue",
                "Angular",
                "Next.js",
                "Redux",
                "Flutter",
                "React Native",
              ],
            },
            {
              title: "Backend",
              icon: Server,
              skills: ["Node.js", "Django", "Laravel", ".NET Core"],
            },
            {
              title: "Databases",
              icon: Database,
              skills: [
                "PostgreSQL",
                "MySQL",
                "MongoDB",
                "Oracle",
              ],
            },
            {
              title: "DevOps & Cloud",
              icon: Cloud,
              skills: [
                "AWS",
                "Azure",
                "GCP",
                "Docker",
                "Kubernetes",
                "CI/CD"
              ],
            },
            {
              title: "Others",
              icon: BlocksIcon,
              skills: [
                "GraphQL",
                "REST APIs",
                "Blockchain(Solidity, Ethereum)",
              ],
            },
          ].map((category, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl border border-green-900/30"
            >
              <h3 className="text-xl font-semibold text-green-500 mb-4 flex items-center">
                <category.icon size={20} className="mr-2" /> {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <TechTag key={skill} tech={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;

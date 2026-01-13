import Project from "../ui/navigation/links/Project";
import projects from 'public/data/projects.json';
import ScrollReveal from "../animation/ScrollReveal";

export default function Projects() {
  return (<div id="Work" className="flex ultra:items-center w-full flex-col bg-gradient-to-b from-slate-900 to-slate-800">
    <img className="w-full h-44" src="/transitions/transition_grey.svg" alt="transition" />
    <ScrollReveal width="100%" className="flex flex-col items-center">
      <p className="flex text-4xl mb-8 mt-8 justify-center text-white font-bold text-center ">プロジェクト</p>
      <div className="flex flex-wrap w-full desktop:pl-20 desktop:pr-20 justify-center ultra:max-w-[1920px]">
        {projects.map((item, index) =>
          <ScrollReveal key={index} delay={index * 0.1} direction="up">
            <Project headline={item.title} image={item.image} text={item.text} tags={item.tags} link={item.link} />
          </ScrollReveal>
        )}
      </div>
    </ScrollReveal>
  </div>);
}
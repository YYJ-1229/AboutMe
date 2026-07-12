import { profile, projects, log, skills } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <>
      <section id="top" className="section">
        <h1 className="hero-thesis">
          현장의 흐름을,
          <br /> <span className="accent">데이터 구조</span>로 옮깁니다.
        </h1>
        <p className="hero-sub">
          봉제 생산 MES를 개발·운영하며 인도네시아·베트남 법인에 시스템을
          전개했습니다. <br />
          기능을 그리기 전에 데이터가 어디서 생기는지부터 확인하고, <br />
          사용자가 일하는 동선에 맞춰 설계합니다.
        </p>
        <div className="hero-links">
          <a href={profile.github}>GitHub</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="section">
        <p className="eyebrow">작업 / Selected work</p>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Log */}
      <section id="log" className="section">
        <p className="eyebrow">경력 / git log --oneline</p>
        <div className="log">
          {log.map((entry) => (
            <div
              key={entry.hash}
              className={`log-row${entry.current ? " current" : ""}`}
            >
              <span className="log-hash">{entry.hash}</span>
              <span className="log-date">{entry.date}</span>
              <span className="log-msg">{entry.message}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="section">
        <p className="eyebrow">기술 / Stack</p>
        <div className="skills">
          {skills.map((group) => (
            <div key={group.group} className="skill-group">
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <p className="eyebrow">연락 / Say hello</p>
        <a href={`mailto:${profile.email}`} className="contact-mail">
          {profile.email}
        </a>
      </section>
    </>
  );
}

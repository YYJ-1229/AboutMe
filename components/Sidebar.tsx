import { profile } from "@/data/profile";

const nav = [
  { href: "#work", label: "작업" },
  { href: "#log", label: "경력" },
  { href: "#stack", label: "기술" },
  { href: "#language", label: "어학" },
  { href: "#contact", label: "연락" }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <a href="#top" className="sidebar-name">
          {profile.name}
        </a>
        <p className="sidebar-role">{profile.role}</p>

        <nav className="nav" aria-label="주요 섹션">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {profile.status.open && (
        <p className="status">
          <span className="dot" aria-hidden="true" />
          {profile.status.label}
        </p>
      )}
    </aside>
  );
}

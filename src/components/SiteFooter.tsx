import { profile } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="ftr">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>{profile.title}</span>
      <a href="#main">Back to top ↑</a>
    </footer>
  );
}

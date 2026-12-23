import { profile } from "@/data/site";

/** A drawing-sheet title block, the way every technical sheet ends. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <dl className="titleblock">
        <div>
          <dt>Drawn by</dt>
          <dd>{profile.name}</dd>
        </div>
        <div>
          <dt>Discipline</dt>
          <dd>{profile.title}</dd>
        </div>
        <div>
          <dt>Sheet</dt>
          <dd>Portfolio</dd>
        </div>
        <div>
          <dt>Scale</dt>
          <dd>1 : 1</dd>
        </div>
        <div>
          <dt>Rev.</dt>
          <dd>{year}</dd>
        </div>
      </dl>
    </footer>
  );
}

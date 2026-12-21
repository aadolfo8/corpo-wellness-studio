import "./proposal-bar.css";

const proposals = [
  { path: "/", label: "Foco II" },
  { path: "/arco", label: "Arco" },
  { path: "/umbral", label: "Umbral" },
];

export const ProposalBar = ({ current }: { current: string }) => (
  <nav className="proposal-bar" aria-label="Propuestas de diseño">
    <span className="proposal-bar-label">Propuesta</span>
    {proposals.map((proposal) => (
      <a key={proposal.path} href={proposal.path} aria-current={current === proposal.path ? "page" : undefined}>
        {proposal.label}
      </a>
    ))}
  </nav>
);

// Sidebar panel collapse/expand icon ([|<] when expanded, [|>] when collapsed).
export function SidebarToggleIcon({ collapsed }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <line x1="9" y1="4" x2="9" y2="20" />
      {collapsed ? (
        <polyline points="13.5 9.5 16 12 13.5 14.5" />
      ) : (
        <polyline points="16 9.5 13.5 12 16 14.5" />
      )}
    </svg>
  );
}

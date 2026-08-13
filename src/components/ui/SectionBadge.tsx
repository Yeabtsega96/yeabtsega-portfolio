interface SectionBadgeProps {
  children: React.ReactNode;
}

export default function SectionBadge({
  children,
}: SectionBadgeProps) {
  return (
    <div
      className={`
        inline-flex
        items-center
        rounded-full
        border
        border-(--border)
        bg-(--surface)
        px-4
        py-1.5
        text-sm
        font-medium
        text-(--primary)
        self-start
        `}
      
    >
      {children}
    </div>
  );
}
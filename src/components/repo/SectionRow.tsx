// SectionRow.tsx
export default function SectionRow({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-8 w-full">
      <div className="">{left}</div>
      <div className="max-w-[600px]">{right}</div>
    </div>
  );
}

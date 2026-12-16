import type { LucideIcon } from "lucide-react";

type SettingsCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function SettingsCard({
  icon: Icon,
  title,
  description,
}: SettingsCardProps) {
  return (
    <section className="flex items-center gap-5 w-80 min-h-28 p-3 border-3 border-[rgb(201,79,20)] rounded-2xl bg-[#FA6200]">
      <Icon size={52} strokeWidth={1} className="shrink-0" />
      <div>
        <h3 className="text-2xl">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>
    </section>
  );
}

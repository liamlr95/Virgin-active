import { PlaceholderBox } from "./PlaceholderBox";

export function FounderCard({
  name,
  role,
  bio,
}: {
  name: string;
  role: string;
  bio: string;
}) {
  return (
    <div className="wire-border bg-paper p-5">
      <PlaceholderBox label={`PORTRAIT · ${name.toUpperCase()}`} ratio="4/5" />
      <div className="mt-4">
        <div className="label-eyebrow text-mute">Founder</div>
        <h3 className="mt-1 text-2xl">{name}</h3>
        <div className="text-sm text-mute">{role}</div>
        <p className="mt-3 text-sm leading-relaxed">{bio}</p>
      </div>
    </div>
  );
}

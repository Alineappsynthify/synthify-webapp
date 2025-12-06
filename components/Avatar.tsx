interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 44 }: AvatarProps) {
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className="flex items-center justify-center rounded-full bg-[#2A2E37] dark:bg-[#2A2E37]"
      style={{ width: size, height: size }}
    >
      <span className="text-[18px] font-bold text-synthify-yellow">
        {initial}
      </span>
    </div>
  );
}

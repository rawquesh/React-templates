interface AvatarProps {
  src?: string | undefined;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeMap = {
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-11 h-11 text-base',
  xl: 'w-14 h-14 text-lg',
};

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

const colorIndex = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-amber-500',
    'bg-rose-500',
    'bg-purple-500',
    'bg-teal-500',
    'bg-orange-500',
    'bg-cyan-500',
  ];
  return colors[Math.abs(hash) % colors.length];
};

export function Avatar({ src, name, size = 'md', className = '' }: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeMap[size]} rounded-full object-cover flex-shrink-0 ${className}`}
      />
    );
  }
  return (
    <span
      className={`${sizeMap[size]} ${colorIndex(name)} text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0 ${className}`}
    >
      {initials(name)}
    </span>
  );
}

interface AvatarGroupProps {
  avatars: { src?: string; name: string }[];
  max?: number;
  size?: AvatarProps['size'];
}

export function AvatarGroup({ avatars, max = 4, size = 'md' }: AvatarGroupProps) {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;
  const sizeMap2 = { sm: 'w-7 h-7 text-xs -ml-2', md: 'w-9 h-9 text-sm -ml-2.5', lg: 'w-11 h-11 text-base -ml-3', xl: 'w-14 h-14 text-lg -ml-3.5' };

  return (
    <div className="flex items-center">
      {visible.map((av, i) => (
        <div key={i} className={`${i > 0 ? sizeMap2[size] : ''} relative`}>
          <Avatar src={av.src} name={av.name} size={size} className="ring-2 ring-white" />
        </div>
      ))}
      {remaining > 0 && (
        <span className={`${sizeMap2[size]} ${colorIndex('more')} text-white rounded-full flex items-center justify-center font-semibold ring-2 ring-white`}>
          +{remaining}
        </span>
      )}
    </div>
  );
}

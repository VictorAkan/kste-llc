import type { Category } from '@/shared/types/domain';

interface CategoryIconProps {
  iconName: Category['iconName'];
  color?: string;
  size?: number;
}

export function CategoryIcon({ iconName, color = '#2F2F33', size = 26 }: CategoryIconProps) {
  switch (iconName) {
    case 'shirt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M8.5 3.5C9.3 4.7 10.5 5.4 12 5.4C13.5 5.4 14.7 4.7 15.5 3.5L20.5 6.2L19 10.6L16.5 9.7V20.5H7.5V9.7L5 10.6L3.5 6.2L8.5 3.5Z"
            fill={color}
          />
        </svg>
      );
    case 'pants':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M7 3.5H17L18.2 20.5H13.6L12 10.5L10.4 20.5H5.8L7 3.5Z"
            stroke={color}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="rgba(0,0,0,0.06)"
          />
          <path d="M7 7H17" stroke={color} strokeWidth={1.4} />
          <path d="M12 3.5V7.5" stroke={color} strokeWidth={1.4} />
        </svg>
      );
    case 'jacket':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M8 4L12 6.5L16 4L20.5 7.2L19 15.5L16.5 14.8V20H7.5V14.8L5 15.5L3.5 7.2L8 4Z"
            stroke={color}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="rgba(0,0,0,0.06)"
          />
          <path d="M12 6.5V20" stroke={color} strokeWidth={1.4} />
          <path d="M8.5 4L10 8.5L12 6.5L14 8.5L15.5 4" stroke={color} strokeWidth={1.3} />
        </svg>
      );
    case 'dress':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M9 3.5L12 6L15 3.5L17 7.5L15 10.5L18.5 20.5H5.5L9 10.5L7 7.5L9 3.5Z"
            stroke={color}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="rgba(0,0,0,0.06)"
          />
          <path d="M9 10.5H15" stroke={color} strokeWidth={1.3} />
        </svg>
      );
    case 'shoe':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 16.5V11.5L7.5 7.5L10.5 10.5C12.8 11.8 15.5 12.5 18.8 13C19.8 13.2 20.5 14 20.5 15V17.5H4V16.5Z"
            stroke={color}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="rgba(0,0,0,0.06)"
          />
          <path d="M4 17.5H20.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
        </svg>
      );
    case 'bag':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect
            x={5}
            y={8}
            width={14}
            height={12}
            rx={2}
            stroke={color}
            strokeWidth={1.6}
            fill="rgba(0,0,0,0.04)"
          />
          <path
            d="M9 8V6.5C9 4.8 10.3 3.5 12 3.5C13.7 3.5 15 4.8 15 6.5V8"
            stroke={color}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
          <path d="M8 12H16" stroke={color} strokeWidth={1.2} strokeLinecap="round" />
        </svg>
      );
    case 'watch':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect x={9} y={2.5} width={6} height={3.5} rx={1} stroke={color} strokeWidth={1.5} />
          <rect x={9} y={18} width={6} height={3.5} rx={1} stroke={color} strokeWidth={1.5} />
          <circle cx={12} cy={12} r={5.5} stroke={color} strokeWidth={1.6} fill="rgba(0,0,0,0.05)" />
          <path d="M12 9.5V12L14 13.5" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
        </svg>
      );
    case 'home':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 11L12 4.5L20 11V19.5H4V11Z"
            stroke={color}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill="rgba(0,0,0,0.05)"
          />
          <path d="M9.5 19.5V14H14.5V19.5" stroke={color} strokeWidth={1.5} />
        </svg>
      );
    case 'tag':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M11.6 3.5H18.5C19.6 3.5 20.5 4.4 20.5 5.5V12.4C20.5 13 20.3 13.5 19.9 13.9L12.4 21.4C11.6 22.2 10.4 22.2 9.6 21.4L3.6 15.4C2.8 14.6 2.8 13.4 3.6 12.6L11.1 5.1C11.4 4.1 11.4 3.5 11.6 3.5Z"
            fill={color}
          />
          <circle cx={16.2} cy={7.8} r={1.5} fill="#C84B4B" />
        </svg>
      );
  }
}

function Icon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "size-5 shrink-0",
  };
  switch (name) {
    case "Flutter":
      return (
        <svg {...common}>
          <path fill="#54C5F8" d="M13.2 3.2h5.2L13.2 8.4 8.8 4z" />
          <path fill="#01579B" d="M8.8 4 13.2 8.4 8.4 13.2 4 8.8z" />
          <path fill="#29B6F6" d="M13.2 8.4 18.4 13.6 13.2 18.8 8 13.6z" />
          <path fill="#01579B" d="M8.4 13.2 13.2 18 10.6 21.2 4 16.6z" />
        </svg>
      );
    case "Dart":
      return (
        <svg {...common}>
          <path fill="#01579B" d="M4 16.8 14.2 4h5.6L4 19.8z" />
          <path fill="#29B6F6" d="M14.2 4 20 9.6V4z" />
          <path fill="#01579B" d="M14.6 14.2 20 20v-5.2z" />
        </svg>
      );
    case "Riverpod":
      return (
        <svg {...common}>
          <path
            fill="#7E57C2"
            d="M12 3.2c2.6 3.2 5.2 6.2 5.2 9.4a5.2 5.2 0 1 1-10.4 0c0-3.2 2.6-6.2 5.2-9.4z"
          />
          <circle cx="12" cy="13.2" r="1.6" fill="#EDE7F6" />
        </svg>
      );
    case "SQLite":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.2" rx="6.2" ry="2.4" fill="#455A64" />
          <path fill="#607D8B" d="M5.8 6.2v5.2c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4V6.2c0 1.3-2.8 2.4-6.2 2.4S5.8 7.5 5.8 6.2z" />
          <path fill="#78909C" d="M5.8 11.4v5.2c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4v-5.2c0 1.3-2.8 2.4-6.2 2.4s-6.2-1.1-6.2-2.4z" />
        </svg>
      );
    case "Neople API":
      return (
        <svg {...common}>
          <rect width="24" height="24" rx="6" fill="#FFF3E0" />
          <path
            fill="#E65100"
            d="M9.2 7.2 5.4 12l3.8 4.8h1.8L7.4 12l3.6-4.8zm5.6 0L18.6 12l-3.8 4.8h-1.8l3.6-4.8-3.6-4.8z"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...common}>
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path fill="#fff" d="M6.2 10.2h6.4v1.5h-2.4V18H8.6v-6.3H6.2zm7.2 0H18v1.5h-1.6v.2c.5-.4 1.2-.7 2-.7 1.6 0 2.5 1 2.5 2.6v4.2h-1.6v-3.8c0-.9-.4-1.4-1.2-1.4-.8 0-1.3.5-1.3 1.5V18h-1.6z" />
        </svg>
      );
    case "Vite":
      return (
        <svg {...common}>
          <path fill="#FFD028" d="M13.6 3.2 20 7.2l-2.2 12.2L12 21.6 6.2 19.4 4 7.2z" />
          <path fill="#9C27B0" d="M15.2 8.2 12.2 18.6 8.8 9.4l6.4-1.2z" />
          <path fill="#42A5F5" d="M8.8 9.4 12.2 18.6 6.4 16.8z" />
        </svg>
      );
    case "Chart.js":
      return (
        <svg {...common}>
          <rect width="24" height="24" rx="6" fill="#FCE4EC" />
          <path fill="#F06292" d="M6 16.5h2.2V9.2H6z" />
          <path fill="#EC407A" d="M10.6 16.5h2.2V6.8h-2.2z" />
          <path fill="#AD1457" d="M15.2 16.5H17.4v-6.2h-2.2z" />
        </svg>
      );
    case "Cordova":
      return (
        <svg {...common}>
          <rect x="7" y="3" width="10" height="18" rx="2" fill="#E8F5E9" stroke="#2E7D32" strokeWidth="1.4" />
          <path stroke="#2E7D32" strokeWidth="1.4" d="M10 6.2h4" />
          <circle cx="12" cy="17.4" r="0.8" fill="#2E7D32" />
        </svg>
      );
    case "Spring Boot":
      return (
        <svg {...common}>
          <path fill="#6DB33F" d="M12 3.2c2.4 2.6 4.2 4.6 4.2 7.4 0 2.6-1.8 4.4-4.2 4.4S7.8 13.2 7.8 10.6c0-1.2.4-2.2 1-3.2C8 9.2 8.6 10 9.6 10c1.6 0 2.2-1.6 2.4-6.8z" />
          <path fill="#3E6F22" d="M12 15v5.6M9.2 18.2h5.6" stroke="#3E6F22" strokeWidth="1.2" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="8" rx="5.2" ry="3.4" fill="#336791" />
          <path fill="#336791" d="M8.2 9.2c.4 3.6 1.6 6 3.8 6s3.4-2.4 3.8-6c-.8 1-2.2 1.6-3.8 1.6s-3-.6-3.8-1.6z" />
          <circle cx="10.2" cy="7.6" r="0.6" fill="#fff" />
          <circle cx="13.6" cy="7.6" r="0.6" fill="#fff" />
        </svg>
      );
    case "KAMIS":
      return (
        <svg {...common}>
          <rect width="24" height="24" rx="6" fill="#FFF8E1" />
          <path fill="#F9A825" d="M7 16.8 12 6.4l5 10.4h-2.1l-.8-1.8H9.9l-.8 1.8zM10.6 13.4h2.8L12 10.2z" />
        </svg>
      );
    case "Gemini":
      return (
        <svg {...common}>
          <path
            fill="#7E57C2"
            d="M12 3.2c.4 3.4 1.6 5.2 4.8 6.2-3.2 1-4.4 2.8-4.8 6.4-.4-3.6-1.6-5.4-4.8-6.4 3.2-1 4.4-2.8 4.8-6.2z"
          />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="24" height="24" rx="6" fill="#F5F5F4" />
          <text x="12" y="16" textAnchor="middle" fontSize="8" fontWeight="700" fill="#44403C">
            {name.slice(0, 2)}
          </text>
        </svg>
      );
  }
}

export function TechChips({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => (
        <li
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white py-1 pr-3 pl-1.5 text-sm text-stone-800"
        >
          <Icon name={name} />
          {name}
        </li>
      ))}
    </ul>
  );
}

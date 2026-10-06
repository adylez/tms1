import React from 'react'

const P = {
  dashboard: <><rect x="3" y="3" width="7" height="8.5" rx="1.6" /><rect x="14" y="3" width="7" height="5" rx="1.6" /><rect x="14" y="11" width="7" height="10" rx="1.6" /><rect x="3" y="14.5" width="7" height="6.5" rx="1.6" /></>,
  users: <><path d="M16 21v-1.8a4 4 0 0 0-4-4H6.5a4 4 0 0 0-4 4V21" /><circle cx="9.2" cy="7.5" r="3.6" /><path d="M21.5 21v-1.8a4 4 0 0 0-3-3.86" /><path d="M16 3.7a3.6 3.6 0 0 1 0 7" /></>,
  user: <><path d="M20 21v-1.8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4V21" /><circle cx="12" cy="7.5" r="3.8" /></>,
  'user-check': <><path d="M15 21v-1.8a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V21" /><circle cx="8.5" cy="7.5" r="3.6" /><path d="m16.5 11.5 2 2 4-4.2" /></>,
  'user-plus': <><path d="M14 21v-1.8a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V21" /><circle cx="8" cy="7.5" r="3.6" /><path d="M19 8v6" /><path d="M22 11h-6" /></>,
  building: <><path d="M3 21h18" /><path d="M5 21V5.2A1.2 1.2 0 0 1 6.2 4h5.6A1.2 1.2 0 0 1 13 5.2V21" /><path d="M13 10h4.8A1.2 1.2 0 0 1 19 11.2V21" /><path d="M8 8h2" /><path d="M8 12h2" /><path d="M8 16h2" /><path d="M15.5 14h1" /><path d="M15.5 17.5h1" /></>,
  'shield-check': <><path d="M12 21.5s7.5-3.7 7.5-9.4V5.4L12 2.5 4.5 5.4v6.7c0 5.7 7.5 9.4 7.5 9.4Z" /><path d="m9 11.8 2.1 2.1 4-4.2" /></>,
  shield: <><path d="M12 21.5s7.5-3.7 7.5-9.4V5.4L12 2.5 4.5 5.4v6.7c0 5.7 7.5 9.4 7.5 9.4Z" /></>,
  'calendar-check': <><rect x="3" y="4.5" width="18" height="16.5" rx="2.2" /><path d="M8 2.5v4" /><path d="M16 2.5v4" /><path d="M3 9.8h18" /><path d="m9 14.6 2 2 4-4" /></>,
  calendar: <><rect x="3" y="4.5" width="18" height="16.5" rx="2.2" /><path d="M8 2.5v4" /><path d="M16 2.5v4" /><path d="M3 9.8h18" /></>,
  tasks: <><path d="M9 3.2h6a1 1 0 0 1 1 1v1.1H8V4.2a1 1 0 0 1 1-1Z" /><path d="M16 5.3h2.2A1.8 1.8 0 0 1 20 7.1v12.1a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19.2V7.1a1.8 1.8 0 0 1 1.8-1.8H8" /><path d="M8.6 11.4h6.8" /><path d="M8.6 15.4h4.6" /></>,
  award: <><circle cx="12" cy="9.2" r="5.6" /><path d="m8.4 13.6-1.1 7.9 4.7-2.6 4.7 2.6-1.1-7.9" /></>,
  book: <><path d="M4 19.2A2.4 2.4 0 0 1 6.4 16.8H20" /><path d="M6.4 2.8H20v18.4H6.4A2.4 2.4 0 0 1 4 18.8V5.2a2.4 2.4 0 0 1 2.4-2.4Z" /><path d="M8.6 7.4h7" /><path d="M8.6 11h7" /></>,
  'bar-chart': <><path d="M12 20.5V10" /><path d="M18 20.5V3.5" /><path d="M6 20.5v-4.8" /></>,
  'pie-chart': <><path d="M12 3a9 9 0 1 0 9 9h-9V3Z" /><path d="M14.6 2.4A9 9 0 0 1 21.6 9.4h-7V2.4Z" /></>,
  folder: <><path d="M3.2 7a2 2 0 0 1 2-2h3.9l2 2.3h7.7a2 2 0 0 1 2 2v8.7a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2Z" /></>,
  bell: <><path d="M18 8.5a6 6 0 1 0-12 0c0 6.4-2.6 8.3-2.6 8.3h17.2S18 14.9 18 8.5" /><path d="M13.7 20.5a2 2 0 0 1-3.4 0" /></>,
  settings: <><circle cx="12" cy="12" r="3.1" /><path d="M19.1 14.6a1.6 1.6 0 0 0 .32 1.76l.06.06a1.95 1.95 0 1 1-2.76 2.76l-.06-.06a1.6 1.6 0 0 0-1.76-.32 1.6 1.6 0 0 0-.97 1.46v.17a1.95 1.95 0 1 1-3.9 0v-.09a1.6 1.6 0 0 0-1.05-1.46 1.6 1.6 0 0 0-1.76.32l-.06.06a1.95 1.95 0 1 1-2.76-2.76l.06-.06a1.6 1.6 0 0 0 .32-1.76 1.6 1.6 0 0 0-1.46-.97h-.17a1.95 1.95 0 1 1 0-3.9h.09a1.6 1.6 0 0 0 1.46-1.05 1.6 1.6 0 0 0-.32-1.76l-.06-.06a1.95 1.95 0 1 1 2.76-2.76l.06.06a1.6 1.6 0 0 0 1.76.32h.08a1.6 1.6 0 0 0 .97-1.46v-.17a1.95 1.95 0 1 1 3.9 0v.09a1.6 1.6 0 0 0 .97 1.46 1.6 1.6 0 0 0 1.76-.32l.06-.06a1.95 1.95 0 1 1 2.76 2.76l-.06.06a1.6 1.6 0 0 0-.32 1.76v.08a1.6 1.6 0 0 0 1.46.97h.17a1.95 1.95 0 1 1 0 3.9h-.09a1.6 1.6 0 0 0-1.46.97Z" /></>,
  'log-out': <><path d="M9.5 21H5.4A2.4 2.4 0 0 1 3 18.6V5.4A2.4 2.4 0 0 1 5.4 3h4.1" /><path d="m16 16.5 4.5-4.5L16 7.5" /><path d="M20.5 12H9.2" /></>,
  'log-in': <><path d="M14.5 21h4.1A2.4 2.4 0 0 0 21 18.6V5.4A2.4 2.4 0 0 0 18.6 3h-4.1" /><path d="m8 16.5-4.5-4.5L8 7.5" /><path d="M3.5 12h11.3" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m20 20-4.4-4.4" /></>,
  plus: <><path d="M12 4.5v15" /><path d="M4.5 12h15" /></>,
  minus: <><path d="M4.5 12h15" /></>,
  edit: <><path d="M11 4.5H5.4A2.4 2.4 0 0 0 3 6.9v11.7A2.4 2.4 0 0 0 5.4 21h11.7a2.4 2.4 0 0 0 2.4-2.4V13" /><path d="M18 3.2a2.1 2.1 0 0 1 3 3L12 15.2l-3.9.9.9-3.9Z" /></>,
  download: <><path d="M21 15.5v3.1A2.4 2.4 0 0 1 18.6 21H5.4A2.4 2.4 0 0 1 3 18.6v-3.1" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M12 15V3" /></>,
  upload: <><path d="M21 15.5v3.1A2.4 2.4 0 0 1 18.6 21H5.4A2.4 2.4 0 0 1 3 18.6v-3.1" /><path d="m16.5 7.5-4.5-4.5-4.5 4.5" /><path d="M12 3v12" /></>,
  eye: <><path d="M1.8 12S5.4 5.2 12 5.2 22.2 12 22.2 12 18.6 18.8 12 18.8 1.8 12 1.8 12Z" /><circle cx="12" cy="12" r="3.2" /></>,
  'eye-off': <><path d="M9.9 5.5A9.6 9.6 0 0 1 12 5.2c6.6 0 10.2 6.8 10.2 6.8a17.6 17.6 0 0 1-3.3 4.2" /><path d="M6.4 6.7A17.4 17.4 0 0 0 1.8 12s3.6 6.8 10.2 6.8a9.9 9.9 0 0 0 3.9-.8" /><path d="M3 3l18 18" /><path d="M9.9 10.1a3.2 3.2 0 0 0 4.3 4.3" /></>,
  check: <><path d="m4.5 12.5 5 5 10-11" /></>,
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  'chevron-down': <><path d="m6 9.5 6 6 6-6" /></>,
  'chevron-up': <><path d="m6 14.5 6-6 6 6" /></>,
  'chevron-right': <><path d="m9.5 6 6 6-6 6" /></>,
  'chevrons-down': <><path d="m7 9.5 5 5 5-5" /><path d="m7 4.5 5 5 5-5" /></>,
  'chevrons-up': <><path d="m7 14.5 5-5 5 5" /><path d="m7 19.5 5-5 5 5" /></>,
  'chevron-left': <><path d="m14.5 6-6 6 6 6" /></>,
  'arrow-up': <><path d="M12 20V4" /><path d="m5.5 10.5 6.5-6.5 6.5 6.5" /></>,
  'arrow-down': <><path d="M12 4v16" /><path d="m5.5 13.5 6.5 6.5 6.5-6.5" /></>,
  'arrow-left': <><path d="M20 12H4" /><path d="m10.5 5.5-6.5 6.5 6.5 6.5" /></>,
  'arrow-right': <><path d="M4 12h16" /><path d="m13.5 5.5 6.5 6.5-6.5 6.5" /></>,
  'more-horizontal': <><circle cx="5.5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="18.5" cy="12" r="1.4" /></>,
  'more-vertical': <><circle cx="12" cy="5.5" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="12" cy="18.5" r="1.4" /></>,
  filter: <><path d="M21 4.5H3l7.2 8.5v5.9l3.6 1.8V13Z" /></>,
  refresh: <><path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" /><path d="M20.8 4v4.8H16" /></>,
  'file-text': <><path d="M14 3.2H7a2 2 0 0 0-2 2v13.6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.2Z" /><path d="M14 3.2V8.2h5" /><path d="M8.6 13h6.8" /><path d="M8.6 16.6h4.6" /></>,
  'file-spreadsheet': <><path d="M14 3.2H7a2 2 0 0 0-2 2v13.6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.2Z" /><path d="M14 3.2V8.2h5" /><path d="M8.6 12.4h6.8" /><path d="M8.6 16h6.8" /><path d="M12 11.6v8" /></>,
  clock: <><circle cx="12" cy="12" r="8.8" /><path d="M12 6.8V12l3.4 2" /></>,
  'alert-triangle': <><path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9.4v4.2" /><path d="M12 17.4h.01" /></>,
  'alert-circle': <><circle cx="12" cy="12" r="8.8" /><path d="M12 7.8v5" /><path d="M12 16.2h.01" /></>,
  'check-circle': <><circle cx="12" cy="12" r="8.8" /><path d="m8.2 12.2 2.6 2.6 5-5.4" /></>,
  'help-circle': <><circle cx="12" cy="12" r="8.8" /><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.1-2.4 3.6" /><path d="M12 17.2h.01" /></>,
  info: <><circle cx="12" cy="12" r="8.8" /><path d="M12 16.4v-5" /><path d="M12 7.8h.01" /></>,
  trash: <><path d="M3.6 6.2h16.8" /><path d="M8.4 6.2V4.6a1.6 1.6 0 0 1 1.6-1.6h4a1.6 1.6 0 0 1 1.6 1.6v1.6" /><path d="M18.4 6.2v13.2a1.6 1.6 0 0 1-1.6 1.6H7.2a1.6 1.6 0 0 1-1.6-1.6V6.2" /><path d="M10.2 10.6v6" /><path d="M13.8 10.6v6" /></>,
  mail: <><rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.2" /><path d="m3.4 6.6 7.5 5.6a2 2 0 0 0 2.2 0l7.5-5.6" /></>,
  phone: <><path d="M21.2 16.9v2.6a1.8 1.8 0 0 1-2 1.8 17.6 17.6 0 0 1-7.7-2.7 17.3 17.3 0 0 1-5.3-5.3A17.6 17.6 0 0 1 3.5 5.5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.3 5.3l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.5 1.9Z" /></>,
  'map-pin': <><path d="M20 10.4c0 6-8 11.6-8 11.6s-8-5.6-8-11.6a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10.2" r="2.9" /></>,
  briefcase: <><rect x="2.8" y="7.4" width="18.4" height="12.8" rx="2.2" /><path d="M8.6 7.4V5.8a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.6" /><path d="M2.8 12.6h18.4" /></>,
  'trending-up': <><path d="m3 16.6 5.6-5.6 3.6 3.6L21 6.4" /><path d="M15.2 6.4H21v5.8" /></>,
  'trending-down': <><path d="m3 7.4 5.6 5.6 3.6-3.6L21 17.6" /><path d="M15.2 17.6H21v-5.8" /></>,
  activity: <><path d="M21 12h-4l-3 8.4-6-16.8L5 12H3" /></>,
  target: <><circle cx="12" cy="12" r="8.8" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.3" /></>,
  key: <><circle cx="7.6" cy="16.4" r="3.6" /><path d="m10.4 13.6 8.4-8.4" /><path d="m16.6 7.4 2 2" /><path d="m14 10 2 2" /></>,
  lock: <><rect x="4.4" y="10.4" width="15.2" height="10.4" rx="2.2" /><path d="M8 10.4V7.2a4 4 0 0 1 8 0v3.2" /></>,
  printer: <><path d="M6.4 9V3.6h11.2V9" /><path d="M6.4 17.6H4.8A1.8 1.8 0 0 1 3 15.8v-4.6A1.8 1.8 0 0 1 4.8 9.4h14.4a1.8 1.8 0 0 1 1.8 1.8v4.6a1.8 1.8 0 0 1-1.8 1.8h-1.6" /><rect x="6.4" y="14" width="11.2" height="6.8" rx="1.4" /></>,
  save: <><path d="M18.6 21H5.4A2.4 2.4 0 0 1 3 18.6V5.4A2.4 2.4 0 0 1 5.4 3h10.2L21 8.4v10.2A2.4 2.4 0 0 1 18.6 21Z" /><path d="M7.4 21v-7.2h9.2V21" /><path d="M7.4 3v5.2h6.4" /></>,
  credit: <><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.4" /><path d="M2.8 9.8h18.4" /><path d="M6.4 14.4h3.2" /></>,
  layers: <><path d="m12 2.6 9 4.8-9 4.8-9-4.8Z" /><path d="m3 12.4 9 4.8 9-4.8" /><path d="m3 17.2 9 4.8 9-4.8" /></>,
  paperclip: <><path d="M20.4 11.2 12 19.6a5.4 5.4 0 0 1-7.6-7.6l8.4-8.4a3.6 3.6 0 0 1 5.1 5.1l-8.5 8.5a1.8 1.8 0 0 1-2.5-2.5l7.8-7.8" /></>,
  grid: <><rect x="3" y="3" width="7.5" height="7.5" rx="1.8" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8" /></>,
  list: <><path d="M8.4 6h12.2" /><path d="M8.4 12h12.2" /><path d="M8.4 18h12.2" /><path d="M3.6 6h.01" /><path d="M3.6 12h.01" /><path d="M3.6 18h.01" /></>,
  sliders: <><path d="M4 20.4v-6.6" /><path d="M4 9.8V3.6" /><path d="M12 20.4v-8.8" /><path d="M12 7.6V3.6" /><path d="M20 20.4v-4.6" /><path d="M20 11.8V3.6" /><path d="M1.6 13.8h4.8" /><path d="M9.6 7.6h4.8" /><path d="M17.6 15.8h4.8" /></>,
  database: <><ellipse cx="12" cy="5.6" rx="8" ry="3.2" /><path d="M20 5.6v12.8c0 1.8-3.6 3.2-8 3.2s-8-1.4-8-3.2V5.6" /><path d="M20 12c0 1.8-3.6 3.2-8 3.2S4 13.8 4 12" /></>,
  star: <><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" /></>,
  menu: <><path d="M3.5 6.5h17" /><path d="M3.5 12h17" /><path d="M3.5 17.5h17" /></>,
  'panel-left': <><rect x="3" y="4" width="18" height="16" rx="2.2" /><path d="M9.4 4v16" /></>,
  'external-link': <><path d="M14 4h6v6" /><path d="m20 4-8.6 8.6" /><path d="M18.4 14.4v4.2a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2V7.6a2 2 0 0 1 2-2h4.2" /></>,
  globe: <><circle cx="12" cy="12" r="8.8" /><path d="M3.4 12h17.2" /><path d="M12 3.2a14 14 0 0 1 0 17.6 14 14 0 0 1 0-17.6Z" /></>,
  zap: <><path d="M13.4 2.4 4 13.6h7l-.4 8L20 10.4h-7Z" /></>,
  flag: <><path d="M4.6 21V3.6" /><path d="M4.6 4.6h11.6l-1.6 3.6 1.6 3.6H4.6" /></>,
  lifeBuoy: <><circle cx="12" cy="12" r="8.8" /><circle cx="12" cy="12" r="3.8" /><path d="m5.9 5.9 4 4" /><path d="m14.1 14.1 4 4" /><path d="m18.1 5.9-4 4" /><path d="m9.9 14.1-4 4" /></>,
  sparkle: <><path d="m12 3 1.9 5.3L19.2 10l-5.3 1.9L12 17.2l-1.9-5.3L4.8 10l5.3-1.7Z" /><path d="M18.6 16.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2.2" /><path d="M3 9.6h18" /><path d="M9.6 20V9.6" /></>,
  building2: <><path d="M2.8 21h18.4" /><path d="M6.4 21V4.4a1.6 1.6 0 0 1 1.6-1.6h6a1.6 1.6 0 0 1 1.6 1.6V21" /><path d="M15.6 9.6h2a1.6 1.6 0 0 1 1.6 1.6V21" /><path d="M9.4 7.2h1.6" /><path d="M9.4 11.2h1.6" /><path d="M9.4 15.2h1.6" /></>,
}

export function Icon({ name, size = 18, strokeWidth = 1.7, className = '', title, ...rest }) {
  const glyph = P[name]
  if (!glyph) return null
  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      focusable="false"
      {...rest}
    >
      {title && <title>{title}</title>}
      {glyph}
    </svg>
  )
}

export default Icon

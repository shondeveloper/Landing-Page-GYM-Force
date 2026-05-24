import type { SVGProps } from 'react';

const whatsappMessage = encodeURIComponent(
  'Hola, quisiera más información sobre los planes, horarios e inscripción en God Force Gym.'
);

type BrandIconProps = SVGProps<SVGSVGElement>;

function instagramIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  );
}

function facebookIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M14.2 8.2V6.9c0-.7.5-1.1 1.2-1.1h1.7V3h-2.6c-2.8 0-4.3 1.7-4.3 4.1v1.1H7.7v3h2.5V21h3.2v-9.8h2.7l.4-3h-3.1Z" />
    </svg>
  );
}

function tiktokIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M15.6 3c.4 2.4 1.8 3.9 4.1 4.1v3.1c-1.5 0-2.9-.5-4.1-1.3v5.9c0 3.4-2.4 6.2-5.9 6.2A5.7 5.7 0 0 1 4 15.3c0-3.8 3.6-6.7 7.3-5.6V13a2.5 2.5 0 0 0-1.4-.4 2.6 2.6 0 1 0 2.6 2.6V3h3.1Z" />
    </svg>
  );
}

function whatsappIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 3a8.8 8.8 0 0 0-7.5 13.4L3.4 21l4.8-1.2A8.9 8.9 0 1 0 12 3Zm0 16a7 7 0 0 1-3.6-1l-.3-.2-2.8.7.8-2.7-.2-.3A7 7 0 1 1 12 19Zm4-5.2c-.2-.1-1.3-.7-1.5-.7s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a5.7 5.7 0 0 1-2.9-2.5c-.2-.3 0-.4.1-.6l.4-.4c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.6c-.2-.4-.4-.3-.6-.3h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.7 3.4.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

export const socialLinks = [
  {
    renderIcon: instagramIcon,
    label: 'Instagram',
    url: 'https://www.instagram.com/caritoalejos/',
  },
  {
    renderIcon: facebookIcon,
    label: 'Facebook',
    url: 'https://facebook.com/share/1BdMekBVhj/',
  },
  {
    renderIcon: tiktokIcon,
    label: 'TikTok',
    url: 'https://www.tiktok.com/@god.force.gym',
  },
  {
    renderIcon: whatsappIcon,
    label: 'WhatsApp',
    url: `https://wa.me/51903218587?text=${whatsappMessage}`,
  },
];

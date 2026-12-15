export type CertIssuerKey =
  | 'kaggle'
  | 'anthropic'
  | 'google-simplilearn'
  | 'microsoft'
  | 'openai'
  | 'amd'
  | 'forage'
  | 'ibm'
  | 'coursera'
  | 'tcs'
  | 'hp';

/**
 * Crisp inline SVG logos for certification issuers and social platforms.
 */
export function CertIssuerLogo({ issuerKey, size = 22 }: { issuerKey: CertIssuerKey; size?: number }) {
  switch (issuerKey) {
    case 'kaggle':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#20BEFF"
            d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.334"
          />
        </svg>
      );
    case 'anthropic':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48Zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017L3.673 20H0L6.569 3.52Zm4.132 9.959L8.453 7.687 6.205 13.48h4.496Z"
          />
        </svg>
      );
    case 'google-simplilearn':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
        </svg>
      );
    case 'microsoft':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
          <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
          <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
          <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
        </svg>
      );
    case 'openai':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 2.75a4.5 4.5 0 0 1 3.9 2.25l4.2 7.27a4.5 4.5 0 0 1 0 4.5l-4.2 7.27a4.5 4.5 0 0 1-3.9 2.25" transform="scale(0.82) translate(2.6, 2.2)" />
          <circle cx="12" cy="12" r="8.2" strokeDasharray="5 3" />
          <circle cx="12" cy="12" r="3.2" />
        </svg>
      );
    case 'forage':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#3B236E" />
          <text x="12" y="15.6" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="Sora, sans-serif" fontWeight="800">F</text>
        </svg>
      );
    case 'amd':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M18.324 9.137L24 14.812V2H11.188l5.675 5.676H7.676v9.188L2 22.54V9.727L7.676 4.05V2H0v20h20v-7.676h-1.676z" transform="scale(0.84) translate(2.2, 2.2)" />
        </svg>
      );
    case 'ibm':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <text x="12" y="15.5" textAnchor="middle" fill="#0F62FE" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800">IBM</text>
        </svg>
      );
    case 'coursera':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="#0056D2" strokeWidth="3.2" strokeDasharray="44 13" strokeDashoffset="-5" />
        </svg>
      );
    case 'tcs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <text x="12" y="15.5" textAnchor="middle" fill="currentColor" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="800">TCS</text>
        </svg>
      );
    case 'hp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0096D6" />
          <text x="12" y="15" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="Sora, sans-serif" fontWeight="800">hp</text>
        </svg>
      );
  }
}

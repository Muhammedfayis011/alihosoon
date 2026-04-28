export function WhatsappButton() {
  return (
    <a
      href="https://wa.me/971551543909?text=Hello%20Alihoson%20Decor%2C%20I%27d%20like%20a%20free%20quote."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp shadow-elegant ring-4 ring-background transition-smooth hover:scale-110"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-10 w-10 drop-shadow-sm">
        <path
          fill="var(--background)"
          d="M16.02 4.24A11.67 11.67 0 0 0 5.9 21.74L4.24 27.8l6.2-1.63a11.63 11.63 0 0 0 5.57 1.42h.01A11.68 11.68 0 0 0 16.02 4.24Zm0 21.38h-.01a9.7 9.7 0 0 1-4.94-1.35l-.36-.21-3.68.96.98-3.58-.23-.37a9.72 9.72 0 1 1 8.24 4.55Z"
        />
        <path
          fill="var(--background)"
          d="M21.33 18.35c-.29-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.29-.77.96-.95 1.16-.17.2-.35.22-.64.07-.29-.15-1.23-.45-2.35-1.45-.87-.77-1.45-1.73-1.62-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.29-1.04 1.02-1.04 2.49s1.07 2.89 1.21 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35Z"
        />
      </svg>
      <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[var(--whatsapp)] opacity-30" />
    </a>
  );
}

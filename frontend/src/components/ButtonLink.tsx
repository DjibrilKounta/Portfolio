type ButtonLinkProps = {
  href: string;
  children: string;
};

export default function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-h-14 items-center justify-center
        border-2 border-current px-8 py-3 text-center text-base
        uppercase tracking-widest hover:underline underline-offset-4
        focus-visible:outline-3 focus-visible:outline-offset-4
        focus-visible:outline-current"
    >
      {children}
    </a>
  );
}

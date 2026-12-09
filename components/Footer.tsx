export default function Footer() {
  return (
    <footer className="flex h-14 items-center justify-center px-8 text-[11px] tracking-[0.06em] text-muted opacity-60 max-[760px]:px-5">
      <small>© {new Date().getFullYear()} SamyLeeDev</small>
    </footer>
  );
}

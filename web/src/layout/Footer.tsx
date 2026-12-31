export function Footer({ text }: { text: string }) {
  return (
    <footer>
      <div className="wrap" id="footer" suppressHydrationWarning>{`${text} © ${new Date().getFullYear()}`}</div>
    </footer>
  );
}

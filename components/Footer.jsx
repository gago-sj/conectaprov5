export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200/60 dark:border-white/10">
      <div className="container-max py-8 text-sm text-gray-500">
        © {new Date().getFullYear()} ConectaPro — Do orçamento à solução.
      </div>
    </footer>
  );
}

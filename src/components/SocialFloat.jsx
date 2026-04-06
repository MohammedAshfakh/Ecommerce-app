export default function SocialFloat() {
  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-50">

      {/* Instagram */}
      <a
        href="https://instagram.com/queenschoice2026"
        target="_blank"
        className="group flex items-center bg-pink-500 p-3 rounded-full hover:rounded-xl transition-all"
      >
        <span className="text-white text-xl">📸</span>

        <span className="ml-2 hidden group-hover:inline text-white text-sm">
          Instagram
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/91934781056"
        target="_blank"
        className="group flex items-center bg-green-500 p-3 rounded-full hover:rounded-xl transition-all"
      >
        <span className="text-white text-xl">💬</span>

        <span className="ml-2 hidden group-hover:inline text-white text-sm">
          WhatsApp
        </span>
      </a>

    </div>
  );
}

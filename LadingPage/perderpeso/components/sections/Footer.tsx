export function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Texto principal */}
        <p className="text-center text-lg font-medium text-gray-800 mb-8">
          Comece sua transformação hoje. O seu futuro mais saudável agradece.
        </p>

        {/* Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 transition"
          >
            Política de Privacidade
          </a>
          <a
            href="#"
            className="text-sm text-gray-600 hover:text-gray-900 transition"
          >
            Termos de Uso
          </a>
        </div>

        {/* Copyright */}
        <p className="text-center text-sm text-gray-500">
          © 2024 Método 30 Dias. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
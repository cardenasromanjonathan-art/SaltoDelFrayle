export default function PrivacyNotice() {
  return (
    <main className="min-h-[60vh] bg-[#f6f3ed] px-6 py-16 md:px-12">
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#143f43]">
          Información del sitio
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#213b3d] md:text-5xl">
          Aviso de privacidad
        </h1>
        <p className="mt-6 text-base leading-relaxed text-[#687674]">
          Esta versión del sitio es una maqueta. Los formularios muestran una confirmación local, pero no envían
          información a un servidor ni la guardan de forma permanente. No ingreses información sensible.
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#687674]">
          Para consultas sobre privacidad, puedes escribir a{' '}
          <a className="font-semibold text-[#143f43] underline" href="mailto:info@elsaltodelfraile.com">
            info@elsaltodelfraile.com
          </a>
          .
        </p>
      </article>
    </main>
  )
}

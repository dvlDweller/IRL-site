export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-4">
          <h2
            id="about-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl"
          >
            About
          </h2>
        </div>

        <div className="max-w-[68ch] space-y-5 text-pretty text-base leading-[1.75] text-muted sm:text-lg lg:col-span-8">
          <p className="text-ink">
            I’m Karl Abraham M. Saboco, a backend developer who builds the server side of real
            products: REST APIs, authentication, relational data models, and the tests that keep
            them dependable.
          </p>
          <p>
            For Craigslist Upgrade, I built the Laravel 13 backend — public categories and listings
            endpoints, seller publishing with a draft-to-sold lifecycle, multi-image uploads, and
            Sanctum-authenticated accounts — while a project partner maintained the Next.js
            frontend.
          </p>
          <p>
            For Bomb Pass API, I built an Express 5 and PostgreSQL service secured with JWT,
            documented with an OpenAPI 3.0.3 contract covering 26 operations, and tested with Jest
            and Supertest.
          </p>
        </div>
      </div>
    </section>
  );
}

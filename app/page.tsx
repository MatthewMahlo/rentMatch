import Image from "next/image";

<div className="text-2xl font-bold">
  Rent<span className="text-[#22A447]">Match</span>

  <Image
  src="/rentmatch-logo.png"
  alt="RentMatch"
  width={220}
  height={80}
  priority
  className="h-auto w-[180px] md:w-[220px]"
/>
</div>


const features = [
  {
    number: "01",
    title: "Create your profile",
    description:
      "Tell us what you're looking for or what you're offering.",
  },
  {
    number: "02",
    title: "Discover your matches",
    description:
      "Browse properties that fit your budget, location and preferences.",
  },
  {
    number: "03",
    title: "Match & connect",
    description:
      "When both sides are interested, connect and arrange a viewing.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAF8] text-[#10231A]">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-2 text-2xl font-bold">
        <div className="flex items-center gap-3">

    <div className="text-2xl font-extrabold tracking-tight">
      <span className="text-[#10231A]">Rent</span>
      <span className="text-[#22A447]">Match</span>
    </div>
  </div>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#how-it-works" className="text-sm font-medium">
            How it works
          </a>
          <a href="#tenants" className="text-sm font-medium">
            For tenants
          </a>
          <a href="#landlords" className="text-sm font-medium">
            For landlords
          </a>
        </div>

        <button className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold">
          Log in
        </button>
      </nav>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-12 lg:grid-cols-2 lg:px-8 lg:pt-20">
        <div>
          <div className="mb-6 inline-flex rounded-full bg-[#EAF6ED] px-4 py-2 text-sm font-semibold text-[#22A447]">
            🏠 The smarter way to rent
          </div>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Find your next place.
            <span className="block text-[#22A447]">
              Find your perfect match.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            RentMatch makes finding a home easier for tenants and finding
            great tenants easier for landlords.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
           <a
  href="/tenant/onboarding"
  className="rounded-full bg-[#22A447] px-7 py-4 font-semibold text-white"
>
  I'm looking for a home →
</a>

            <button className="rounded-full border border-gray-200 bg-white px-7 py-4 font-semibold transition hover:bg-gray-50">
              I have a property
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-gray-500">
            <div className="flex -space-x-2">
              <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-300" />
              <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-400" />
              <div className="h-8 w-8 rounded-full border-2 border-white bg-gray-500" />
            </div>

            <span>Built for tenants & landlords</span>
          </div>
        </div>

        {/* Property Preview */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#EAF6ED]" />

          <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-3 shadow-2xl">
            <div className="relative h-[420px] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400">
              <div className="absolute inset-0 flex items-center justify-center text-8xl">
                🏡
              </div>

              <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#22A447] shadow">
                ❤️ 94% Match
              </div>

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 backdrop-blur">
                <p className="text-2xl font-bold">
                  R8,500
                  <span className="text-sm font-normal text-gray-500">
                    {" "}
                    / month
                  </span>
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  Modern 2-Bed Apartment
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  📍 Pretoria East
                </p>

                <div className="mt-4 flex gap-3 text-xs text-gray-500">
                  <span>🛏 2 Beds</span>
                  <span>🚿 1 Bath</span>
                  <span>🚗 Parking</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-5 py-4">
              <button className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-xl shadow-sm">
                ✕
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF6ED] text-xl shadow-sm">
                ⭐
              </button>

              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22A447] text-xl text-white shadow-sm">
                ♥
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-t border-gray-100 bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold text-[#22A447]">HOW IT WORKS</p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight">
              Renting just got easier.
            </h2>

            <p className="mt-4 text-gray-500">
              No endless searching. No unnecessary back-and-forth.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-3xl border border-gray-100 bg-[#F8FAF8] p-8"
              >
                <span className="text-sm font-bold text-[#22A447]">
                  {feature.number}
                </span>

                <h3 className="mt-5 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#10231A]">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Your next home could be
            <span className="text-[#55D47B]"> one match away.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-400">
            Join RentMatch and make renting simpler.
          </p>

          <button className="mt-8 rounded-full bg-[#22A447] px-8 py-4 font-semibold text-white">
            Get started →
          </button>
        </div>
      </section>
    </main>
  );
}
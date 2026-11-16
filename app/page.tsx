"use client";


const categories = [
  { name: "Engineered Wood", count: "120+ floors", img: "/images/cat-engineered.webp", tag: "Most popular" },
  { name: "Luxury Vinyl (LVT)", count: "84 floors", img: "/images/cat-vinyl.webp", tag: "Waterproof" },
  { name: "Laminate", count: "62 floors", img: "/images/cat-laminate.webp", tag: "From $14/m²" },
];

const polaroids = [
  { img: "/images/lifestyle-1.webp", handle: "@thelofthovee", rotate: "-6deg", offset: "translate-y-2" },
  { img: "/images/lifestyle-2.webp", handle: "@lucyschapters", rotate: "3deg", offset: "-translate-y-2" },
  { img: "/images/lifestyle-3.webp", handle: "@plum_stone_renovation", rotate: "-2deg", offset: "translate-y-4", smallText: true },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-border"
        style={{ backgroundImage: `url("/images/floor-bg.webp")`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cream/40 via-cream/10 to-cream/60" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-2 lg:py-10">
          {/* Polaroids */}
          <div className="relative flex items-center justify-center gap-2 sm:gap-4">
            {polaroids.map((p, i) => (
              <div
                key={i}
                className={`group relative w-[calc((100%_-_1rem)/3)] shrink-0 bg-white p-2 pb-12 shadow-2xl transition-transform hover:!rotate-0 hover:scale-105 sm:w-44 sm:p-3 sm:pb-14 md:w-52 lg:w-[calc((100%_-_2rem)/3)] ${p.offset}`}
                style={{ transform: `rotate(${p.rotate})` }}
              >
                <img src={p.img} alt={p.handle} className="aspect-[3/4] w-full object-cover" loading="eager" width={768} height={1024} />
                <span className={`absolute bottom-2 left-0 right-0 px-1 text-center font-script text-foreground/70 sm:bottom-3 sm:px-0 ${p.smallText ? "text-[10px] sm:text-base" : "text-xs sm:text-lg"}`}>{p.handle}</span>
              </div>
            ))}
          </div>

          {/* Sale block */}
          <div className="relative flex flex-col items-center justify-center text-center">
            <div className="font-serif text-2xl tracking-[0.2em] text-foreground/80">END OF SEASON</div>
            <div className="font-serif text-5xl font-semibold leading-none tracking-tight text-foreground">
              SALE
            </div>
            <div className="mt-2 w-full max-w-52 bg-sale px-3 py-2 text-background shadow-lg">
              <div className="font-serif text-sm font-semibold">SAVE UP TO 70%</div>
              <div className="text-[10px] uppercase tracking-[0.3em] opacity-90">on selected lines</div>
            </div>
            <div className="mt-6 text-xs uppercase tracking-[0.3em] text-foreground/70">Hurry! Offer ends:</div>
            <Countdown />
            <button className="mt-6 bg-foreground px-10 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand">
              Shop now
            </button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-white py-6 md:py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex justify-center md:mb-8">
            <img src="/images/cc.webp" alt="Affordable Floors, Luxury Experience" className="h-auto w-full max-w-[900px]" />
          </div>
          <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-8 md:gap-x-16">
            {[
              { img: "/images/icon-free-samples.webp", text: "Free XL Samples Next Day", href: "/order-free-samples" },
              { img: "/images/icon-floors.webp", text: "250+ Floors to Choose From", href: "/sale" },
              { img: "/images/icon-price-match.webp", text: "Unbeatable Price Match Promise", href: "/price-match-promise" },
              { img: "/images/icon-homes.webp", text: "187,000+ Happy Homes", href: "/customer-gallery" },
            ].map(item => (
              <a key={item.text} href={item.href} className="flex w-[180px] flex-col items-center gap-3 text-center">
                <div className="flex h-[80px] items-center justify-center">
                  <img src={item.img} alt={item.text} className="max-h-full max-w-full" loading="lazy" />
                </div>
                <h4 className="font-sans text-base font-semibold leading-tight text-foreground">{item.text}</h4>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="border-b border-border bg-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-stretch">
            {/* Sale Card */}
            <div className="flex w-full flex-col items-center border border-border bg-cream px-8 py-8 text-center lg:w-auto lg:min-w-[320px]">
              <div className="mb-4">
                <img
                  src="/images/icon_summer_sale_26_hp_png.webp"
                  alt="Summer Sale"
                  width="260"
                  height="46"
                  className="mx-auto"
                />
              </div>
              <div className="mb-4">
                <div className="font-serif text-2xl font-bold tracking-wider text-sale">SAVE UP TO 70%</div>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-foreground/70">ON SELECTED LINES</p>
              </div>
              <div className="mb-6 text-xs uppercase tracking-[0.15em] text-foreground/60">
                OFFER ENDS <b>FRIDAY 12<sup>TH</sup> JUNE</b>
              </div>
              <a
                href="/vinyl"
                className="mt-auto inline-block bg-foreground px-10 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
              >
                Shop now
              </a>
            </div>

            {/* Promo Items */}
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/engineered-wood" className="block">
                  <img
                    src="/images/hp_june_26_roselea_cottage_2_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a href="/engineered-wood" className="text-sm font-semibold text-white hover:text-brand">
                    @roselea.cottage_
                  </a>
                </div>
              </div>

              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/laminate" className="block">
                  <img
                    src="/images/hp_june_26_nesting_in_grey_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a href="/laminate" className="text-sm font-semibold text-white hover:text-brand">
                    @nesting_in_grey
                  </a>
                </div>
              </div>

              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/vinyl" className="block">
                  <img
                    src="/images/hp_june_26_thelondonhomefix_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a href="/vinyl" className="text-sm font-semibold text-white hover:text-brand">
                    @meetxmillie
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
          <div className="mb-10 text-center">
            <div className="font-serif text-4xl text-brand sm:text-5xl">Find your Luxury Flooring</div>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
              Your dream floor starts here. Take a look through our flooring types below.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="img-container">
              <a href="#">
                <img src="/images/sample_img_png.webp" alt="" loading="lazy" className="w-full" />
              </a>
            </div>
            <div className="img-container">
              <a href="/engineered-wood" className="group block">
                <div className="relative">
                  <img src="/images/engineered_flooring_img_png.webp" alt="" loading="lazy" className="w-full" />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">Engineered Wood</span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Prices from: $20.99m<sup>2</sup>
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/solid-wood" className="group block">
                <div className="relative">
                  <img src="/images/solid_wood_img_png.webp" alt="" loading="lazy" className="w-full" />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">Solid Wood</span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Prices from: $46.99m<sup>2</sup>
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/vinyl" className="group block">
                <div className="relative">
                  <img src="/images/lvt_img_png.webp" alt="" loading="lazy" className="w-full" />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">Vinyl (LVT)</span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Prices from: $13.99m<sup>2</sup>
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/laminate" className="group block">
                <div className="relative">
                  <img src="/images/laminate_img_png.webp" alt="" loading="lazy" className="w-full" />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">Laminate</span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Prices from: $11.99m<sup>2</sup>
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/vinyl" className="group block">
                <div className="relative">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img src="/images/lucid-herringbone-essence.webp" alt="Herringbone Vinyl Flooring" loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">Herringbone</span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Vinyl &amp; Engineered
                    </span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineered Wood products */}
      <section className="block_products border-b border-border bg-background py-12">
        <div className="px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col justify-center border border-border bg-brand p-6 text-brand-foreground">
              <h2 className="font-serif text-2xl font-semibold">Engineered Wood:</h2>
              <p className="mt-1 text-sm opacity-80">Prices from: $20.99/m²</p>
              <a href="/engineered-wood" className="mt-4 inline-block self-start border border-brand-foreground/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-foreground hover:text-brand">
                Shop Deals Now &gt;
              </a>
            </div>
            {[
              { name: "Denver Summer Engineered Oak", href: "/product/elgin-farmhouse-oak", img: "/images/homepage_EO2105_jpeg.webp", price: "$20.99", width: "125mm", thickness: "10mm", length: "300-1200mm" },
              { name: "Studley Corn Engineered Oak", href: "/product/studley-corn-oak", img: "/images/homepage_EO5019_jpeg.webp", price: "$37.99", width: "190mm", thickness: "14mm", length: "1900mm" },
              { name: "Painswick Wheat Engineered Oak", href: "/product/painswick-natural-oak", img: "/images/homepage_HE4045_jpeg.webp", price: "$43.99", width: "125mm", thickness: "14mm", length: "600mm" },
              { name: "Painswick Silky Engineered Oak", href: "/product/painswick-wide-plank", img: "/images/homepage_HE6001_jpg.webp", price: "$26.99", width: "80mm", thickness: "10mm", length: "300mm" },
            ].map(p => (
              <div key={p.name} className="group border border-border bg-cream p-4 transition-shadow hover:shadow-lg">
                <a href={p.href} className="block">
                  <div className="aspect-[600/390] overflow-hidden bg-white">
                    <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </a>
                <div className="mt-2 flex gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.width}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.thickness}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.length}
                  </span>
                </div>
                <a href={p.href} className="mt-2 block font-serif text-base font-semibold leading-tight hover:text-brand">{p.name}</a>
                <div className="mt-2">
                  <span className="font-serif text-lg font-semibold text-sale">Only {p.price}</span>
                  <span className="text-xs text-muted-foreground">m²</span>
                </div>
                <a href={p.href} className="mt-3 inline-block border border-brand bg-brand px-5 py-2 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground hover:border-foreground">
                  Shop now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vinyl Flooring products */}
      <section className="block_products border-b border-border bg-background py-12">
        <div className="px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col justify-center border border-border bg-brand p-6 text-brand-foreground">
              <h2 className="font-serif text-2xl font-semibold">Vinyl Flooring:</h2>
              <p className="mt-1 text-sm opacity-80">Prices from: $13.99/m²</p>
              <a href="/vinyl" className="mt-4 inline-block self-start border border-brand-foreground/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-foreground hover:text-brand">
                Shop Deals Now &gt;
              </a>
            </div>
            {[
              { name: "Classic Sandmere Oak Click Vinyl", href: "/product/aqualock-pro-natural-oak", img: "/images/homepage_LFLVT104_jpeg.webp", price: "$19.99", width: "180mm", thickness: "5mm", length: "1220mm" },
              { name: "Classic Grey Birch Herringbone Click Vinyl", href: "/product/verona-herringbone-lvt", img: "/images/homepage_LFLVT206_jpeg.webp", price: "$21.99", width: "128mm", thickness: "5mm", length: "615mm" },
              { name: "Accent 2mm Soft Hazel Oak Herringbone LVT", href: "/product/verona-chevron-natural", img: "/images/homepage_LFGDV201_jpeg.webp", price: "$13.99", width: "76mm", thickness: "2mm", length: "457mm" },
              { name: "Accent 2mm Soft Hazel Oak LVT", href: "/product/stonecore-slate", img: "/images/homepage_LFGDV101_jpeg.webp", price: "$13.99", width: "228mm", thickness: "2mm", length: "1219mm" },
            ].map(p => (
              <div key={p.name} className="group border border-border bg-cream p-4 transition-shadow hover:shadow-lg">
                <a href={p.href} className="block">
                  <div className="aspect-[600/390] overflow-hidden bg-white">
                    <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </a>
                <div className="mt-3 flex gap-3 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.width}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.thickness}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.length}
                  </span>
                </div>
                <a href={p.href} className="mt-2 block font-serif text-base font-semibold leading-tight hover:text-brand">{p.name}</a>
                <div className="mt-2">
                  <span className="font-serif text-lg font-semibold text-sale">Only {p.price}</span>
                  <span className="text-xs text-muted-foreground">m²</span>
                </div>
                <a href={p.href} className="mt-3 inline-block border border-brand bg-brand px-5 py-2 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground hover:border-foreground">
                  Shop now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial block */}
      <section className="relative grid gap-0 lg:grid-cols-2">
        <div
          className="min-h-[260px] min-w-0 bg-cover bg-center lg:min-h-[420px]"
          style={{ backgroundImage: `url("/images/floor-bg.webp")` }}
          aria-hidden
        />
        <div className="flex min-w-0 flex-col justify-center bg-foreground px-6 py-16 text-background sm:px-8 sm:py-20 lg:px-20">
          <div className="font-script text-3xl text-background/70">Made for living</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Floors that age beautifully, season after season.
          </h2>
          <p className="mt-6 max-w-md text-background/80">
            Every plank is hand-selected from sustainable European forests and finished
            with natural oils to bring out the grain. Built to last decades — not seasons.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="bg-background px-8 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              Order Free Samples
            </button>
            <button className="border border-background/40 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-background/10">
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Customer gallery */}
      <section className="customer-homes-gallery border-b border-border bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-4xl font-semibold">Our Floors, Your Homes</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Check out these floors looking right at home in your photos. From solid and engineered wood flooring to luxury laminates, we're presenting our floors styled by you.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {[
              "/images/HE6004-jade_jpg.webp",
              "/images/VER103-udors2_jpg.webp",
              "/images/HE6004-horseshoe_jpg.webp",
              "/images/HE1196-roselea_jpg.webp",
              "/images/EC3188-victorian_jpg.webp",
              "/images/EO2121-studio9_jpg.webp",
              "/images/PAR404-housetour_jpg.webp",
            ].map(url => (
              <div key={url} className="overflow-hidden">
                <img src={url} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-border bg-background py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <div className="mb-2 inline-flex items-center gap-2 text-sm">
              <span className="font-semibold">Excellent</span>
              <span className="text-yellow-500 text-2xl">★★★★★</span>
              <span className="text-muted-foreground">8,474 reviews on Trustpilot</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold">What our customers say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: "Sarah M.", text: "The samples arrived next day and the quality was exceptional. We chose the Painswick Oak and it transformed our living room completely.", floor: "Painswick Oak" },
              { name: "James & Holly", text: "Best price we found anywhere, and the price-match promise sealed the deal. Beautiful herringbone parquet, installation was straightforward.", floor: "Studley Corn Oak" },
              { name: "Marcus T.", text: "From sample to delivery in under a week. The team went above and beyond when we needed an extra pack. Genuine craftsmanship.", floor: "Elgin Farmhouse" },
            ].map(r => (
              <div key={r.name} className="border border-border bg-cream p-8">
                <div className="text-yellow-500 text-2xl">★★★★★</div>
                <p className="mt-4 font-serif text-lg italic leading-relaxed text-foreground/90">"{r.text}"</p>
                <div className="mt-6 text-sm">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-muted-foreground">Bought: {r.floor}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Home Awards */}
      <section className="border-b border-border bg-[#C8A461] py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="min-w-0 overflow-hidden">
              <img src="/images/ideal_home_awards_png.webp" alt="Ideal Home Awards" width="637" height="385" className="w-full" />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <div className="w-28 shrink-0 sm:w-36">
                <img src="/images/newbadge_july_banner_png.webp" alt="Best Living Room Flooring" width="180" height="256" className="w-full" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Best Living Room Flooring 2025:</h4>
                <h2 className="mt-2 font-serif text-3xl font-semibold">Elgin Farmhouse Engineered Oak</h2>
                <p className="mt-3 text-sm italic text-foreground/70">"With its timeless, natural look, engineered oak is hardwearing, so is perfectly suitable for busy family life."</p>
                <a href="/product/elgin-farmhouse-oak" className="mt-6 inline-block bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand">
                  Shop now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="border-b border-border bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl font-semibold">Luxury Made Affordable Since 2012</h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                Luxury Flooring is one of the UK's go-to names for wood flooring online, with over 8,000 verified Trustpilot reviews and a solid 4.5-star rating. We've helped more than 100,000 homes across the UK find their perfect floor, from gorgeous engineered oak and solid hardwood to luxury vinyl and laminate.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                With over 10 years of experience and 250+ floors in stock, we make it easy to find your dream floor. Order unlimited free samples, get honest advice from our team, and enjoy next-day delivery across mainland UK!
              </p>
              <a href="#" className="mt-6 inline-block border border-[#6C7C69] bg-[#6C7C69] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#5a6a57] hover:bg-[#5a6a57]">
                About Luxury Flooring
              </a>
            </div>
            <div className="overflow-hidden">
              <img src="/images/aboutus_jpg.webp" alt="Luxury Made Affordable Since 2012" width="1805" height="1128" loading="lazy" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Fast Delivery */}
      <section className="border-b border-border bg-background py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <img src="/images/icon_fast_delivery_png.webp" alt="Fast Delivery" width="95" height="95" className="size-16 shrink-0 md:size-20" />
            <div>
              <h5 className="font-serif text-xl font-semibold">Fast, Flexible Delivery</h5>
              <p className="mt-1 text-sm text-foreground/70">We deliver across the UK, including Northern Ireland, with next-day and standard delivery options (up to 4 working days).</p>
            </div>
          </div>
          <a href="#" className="border border-black bg-black px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-black/80 hover:border-black max-md:w-full max-md:text-center">
            Learn More
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-brand py-16 text-brand-foreground">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 md:grid-cols-2">
          <div>
            <div className="font-script text-3xl opacity-80">Stay inspired</div>
            <h2 className="font-serif text-4xl font-semibold">Get $25 off your first order</h2>
            <p className="mt-2 text-brand-foreground/80">Join 50,000+ homeowners. Trends, offers and styling tips — no spam.</p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row sm:gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 bg-background/10 px-4 py-3 text-sm text-brand-foreground placeholder:text-brand-foreground/60 outline-none ring-1 ring-background/30 focus:ring-background"
            />
            <button className="bg-background px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream sm:w-auto">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function Countdown() {
  const blocks = [
    { v: "02", l: "Days" },
    { v: "08", l: "Hrs" },
    { v: "59", l: "Mins" },
    { v: "27", l: "Sec" },
  ];
  return (
    <div className="mt-3 flex gap-2">
      {blocks.map(b => (
        <div key={b.l} className="flex w-14 flex-col items-center bg-background py-2 shadow">
          <span className="font-serif text-2xl font-semibold">{b.v}</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{b.l}</span>
        </div>
      ))}
    </div>
  );
}

export default Index;

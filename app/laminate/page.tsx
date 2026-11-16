import { CategoryPage } from "@/components/CategoryPage";
const catLaminate = "/images/cat-laminate.jpg";
const catEngineered = "/images/cat-engineered.jpg";
const catParquet = "/images/cat-parquet.jpg";
const lifestyle2 = "/images/lifestyle-2.jpg";
const lifestyle3 = "/images/lifestyle-3.jpg";

export default function Page() {
  return (
    <CategoryPage
      eyebrow="Laminate"
      title="Laminate Flooring"
      intro="Hard-wearing, easy to install, and incredible value. Modern laminate looks remarkably close to the real thing — at a fraction of the price."
      hero={catLaminate}
      category="Laminate"
      filters={[]}
      productsFullWidth
      bannerCompact
      hideEyebrow
      promoBanner
      products={[
        {
          slug: "cotswold-natural-oak",
          name: "Cotswold Natural Oak",
          collection: "Cotswold",
          price: 14.99,
          was: 19.99,
          img: catLaminate,
          badge: "From $14/m²",
        },
        {
          slug: "highland-smoked-oak",
          name: "Highland Smoked Oak",
          collection: "Highland",
          price: 19.99,
          img: catEngineered,
          badge: "Selling fast",
        },
        {
          slug: "urban-slate-laminate",
          name: "Urban Slate Laminate",
          collection: "Urban",
          price: 17.5,
          img: lifestyle3,
          badge: "Selling fast",
        },
        {
          slug: "cotswold-herringbone",
          name: "Cotswold Herringbone",
          collection: "Cotswold",
          price: 24.99,
          img: catParquet,
          badge: "New",
        },
        {
          slug: "highland-wide-plank",
          name: "Highland Wide Plank",
          collection: "Highland",
          price: 22.99,
          was: 28.99,
          img: lifestyle2,
          badge: "Save 20%",
        },
        {
          slug: "urban-aqua-resist-12mm",
          name: "Urban Aqua-Resist 12mm",
          collection: "Urban",
          price: 27.99,
          img: catLaminate,
          badge: "Waterproof",
        },
        {
          slug: "versatile-grizzly",
          name: "Grizzly — Versatile Flooring",
          collection: "Versatile",
          price: 1.29,
          img: "/images/grizzly.webp",
          badge: "Canada",
        },
        {
          slug: "versatile-mulga-oak",
          name: "Mulga Oak — Versatile Flooring",
          collection: "Versatile",
          price: 1.49,
          img: "/images/mulga-oak.webp",
          badge: "Bestseller",
        },
        {
          slug: "versatile-merida-laminate",
          name: "Merida Laminate — Versatile Flooring",
          collection: "Versatile",
          price: 1.39,
          img: "/images/merida.webp",
          badge: "Selling fast",
        },
        {
          slug: "versatile-lunaflora",
          name: "Lunaflora Plastic Laminate — Versatile Flooring",
          collection: "Versatile",
          price: 2.29,
          img: "/images/lunaflora.webp",
          badge: "Waterproof",
        },
        {
          slug: "versatile-glacier",
          name: "Glacier — Versatile Flooring",
          collection: "Versatile",
          price: 1.19,
          img: "/images/glacier.webp",
          badge: "Selling fast",
        },
        {
          slug: "versatile-meteor",
          name: "Meteor — Versatile Flooring",
          collection: "Versatile",
          price: 1.29,
          img: "/images/meteor.webp",
          badge: "Canada",
        },
      ]}
      faq={[
        {
          q: "How long does laminate last?",
          a: "A quality AC4–AC5 laminate will last 15–25 years in a domestic home with normal wear and the right underlay.",
        },
        {
          q: "Can laminate go in a bathroom?",
          a: "Only our waterproof laminate ranges are suitable for bathrooms — look for the Aqua-Resist badge.",
        },
        {
          q: "Do I need underlay?",
          a: "Yes. The right underlay improves acoustics, comfort and longevity. We stock acoustic, damp-proof and UFH-compatible options.",
        },
      ]}
    />
  );
}

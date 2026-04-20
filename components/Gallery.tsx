"use client";

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&q=80&fit=crop",
  "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=80&fit=crop",
];

export default function Gallery() {
  const doubled = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

  return (
    <section
      className="py-20"
      style={{ background: "var(--bg-alt)", overflow: "hidden" }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12 mb-12">
        <div className="flex items-center gap-3 mb-5">
          <span className="thin-divider" />
          <span className="section-label">Project Gallery</span>
        </div>
        <h2
          className="font-serif font-light"
          style={{ fontSize: "clamp(30px, 3vw, 48px)", color: "var(--primary)" }}
        >
          Our{" "}
          <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Showcase</em>
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="gallery-track flex gap-3 w-max">
          {doubled.map((src, i) => (
            <div
              key={i}
              className="shrink-0 overflow-hidden"
              style={{ width: "340px", height: "240px" }}
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

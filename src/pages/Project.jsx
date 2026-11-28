import stEves from "../assets/st-eves.png";
import evesShop from "../assets/eves-shop.png";

const projects = [
  {
    title: "St Eves Appointment Booking",
    description:
      "A medical appointment booking system. Patients find a doctor and book a free time slot, doctors manage their schedules and write visit notes, and each role only sees what it is allowed to see.",
    image: stEves,
    demo: "https://youtu.be/DvlkFNO9T8U",
    live: "https://st-eves-frontend.vercel.app",
    code: "https://github.com/eve-beep-ij/st-eves-frontend",
    backend: "https://github.com/eve-beep-ij/st-eves-api",
  },
  // {
  //   title: "Eves Shop E-commerce",
  //   description:
  //     "A dropshipping store. Customers browse products, fill a cart, create an account and place orders, then follow each order's status and tracking number.",
  //   image: evesShop,
  //   demo: "https://youtu.be/yv7Vy5IkbGY",
  //   live: "https://eves-shop-frontend.vercel.app",
  //   code: "https://github.com/eve-beep-ij/eves-shop-frontend",
  //   backend: "https://github.com/eve-beep-ij/eves-shop-api",
  // },
];

export default function Project() {
  return (
    <section className="content-section">
      <h1>Projects</h1>
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.title} className="project-card">
            {p.image && (
              <img src={p.image} alt={`${p.title} screenshot`} className="project-image" />
            )}
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <div className="project-links">
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer">Watch demo</a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer">Live site</a>
              )}
              {p.code && (
                <a href={p.code} target="_blank" rel="noreferrer">Code</a>
              )}
              {p.backend && (
                <a href={p.backend} target="_blank" rel="noreferrer">Backend code</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
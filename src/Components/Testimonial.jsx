// src/components/Testimonial.jsx
import React, { useRef } from "react";
import "../Style/Testimonial.css";

function Testimonial() {
  const testimonials = [
    {
      id: 1,
      name: "Nishant Furtado",
      date: "19/07/2025",
      text: "After searching the whole world, MyTyles saved the day for us. Massive collection of tiles and options. The team is prompt, helped in selection and stuck to the delivery timelines. Fantastic experience!",
    },
    {
      id: 2,
      name: "Nishant Furtado",
      date: "19/07/2025",
      text: "After searching the whole world, MyTyles saved the day for us. Massive collection of tiles and options. The team is prompt, helped in selection and stuck to the delivery timelines. Fantastic experience!",
    },
    {
      id: 3,
      name: "Nishant Furtado",
      date: "19/07/2025",
      text: "After searching the whole world, MyTyles saved the day for us. Massive collection of tiles and options. The team is prompt, helped in selection and stuck to the delivery timelines. Fantastic experience!",
    },
    {
      id: 4,
      name: "Nishant Furtado",
      date: "19/07/2025",
      text: "After searching the whole world, MyTyles saved the day for us. Massive collection of tiles and options. The team is prompt, helped in selection and stuck to the delivery timelines. Fantastic experience!",
    },
    {
      id: 5,
      name: "Nishant Furtado",
      date: "19/07/2025",
      text: "After searching the whole world, MyTyles saved the day for us. Massive collection of tiles and options. The team is prompt, helped in selection and stuck to the delivery timelines. Fantastic experience!",
    },
  ];

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        {/* Header */}
        <div className="testimonial-header">
          <h2 className="testimonial-heading">
            <span className="highlight-badge">Testimonials</span>
          </h2>
          <p className="testimonial-text">
            We don't sell tiles, we sell experience. This is what our clients
            have to say about MYTYLES when asked to review our tile collection
            and services. Google rates us 4.8 from 12.6K+ reviews. Here's a
            glimpse of the newest reviews from clients across India.
          </p>
        </div>

        {/* Arrows */}
        <div className="testimonial-nav">
          <button className="arrow left" onClick={scrollLeft}>
            &#8592;
          </button>
          <button className="arrow right" onClick={scrollRight}>
            &#8594;
          </button>
        </div>

        {/* Testimonials Grid (scrollable) */}
        <div className="testimonial-grid scrollable" ref={scrollRef}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-top">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/147/147144.png"
                  alt="Avatar"
                  className="testimonial-avatar"
                />
                <div>
                  <div className="testimonial-stars">★★★★★</div>
                  <p className="testimonial-date">{testimonial.date}</p>
                </div>
              </div>
              <p className="testimonial-message">{testimonial.text}</p>
              <p className="testimonial-author">
                – <strong>{testimonial.name}</strong>,{" "}
                <span className="verified">Verified Customer</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonial;

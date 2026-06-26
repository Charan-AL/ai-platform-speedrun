import { useScrollReveal } from '../hooks/useScrollReveal';
import './Testimonials.css';

export default function Testimonials() {
  const ref = useScrollReveal();
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      company: 'TechCorp Inc',
      role: 'CTO',
      review:
        'NeuraFlow transformed how we automate. Reduced manual processes by 80% in just 3 weeks.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      company: 'Global Finance Ltd',
      role: 'Head of Operations',
      review:
        'The AI agents handle our complex workflows better than any tool we tried before. Game-changer.',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      id: 3,
      name: 'Priya Patel',
      company: 'StartupHub',
      role: 'Founder',
      review:
        'From setup to production in days. The support team is incredibly responsive and knowledgeable.',
      rating: 5,
      avatar: '👩‍🔬'
    }
  ];

  return (
    <section id="testimonials" className="testimonials-section" ref={ref}>
      <div className="section-header">
        <h2>Loved by Enterprise Teams</h2>
        <p>See what our customers are saying</p>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="rating">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <span key={i} className="star">★</span>
              ))}
            </div>

            <p className="review-text">{testimonial.review}</p>

            <div className="reviewer-info">
              <div className="avatar">{testimonial.avatar}</div>
              <div className="reviewer-details">
                <div className="reviewer-name">{testimonial.name}</div>
                <div className="reviewer-meta">
                  {testimonial.role} at {testimonial.company}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

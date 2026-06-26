import { useScrollReveal } from '../hooks/useScrollReveal';
import cogIcon from '../assets/cog-8-tooth.svg';
import linkIcon from '../assets/link.svg';
import chartIcon from '../assets/chart-pie.svg';
import './Testimonials.css';

const avatarMap = {
  icon1: cogIcon,
  icon2: linkIcon,
  icon3: chartIcon
};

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
      avatar: 'icon1'
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      company: 'Global Finance Ltd',
      role: 'Head of Operations',
      review:
        'The AI agents handle our complex workflows better than any tool we tried before. Game-changer.',
      rating: 5,
      avatar: 'icon2'
    },
    {
      id: 3,
      name: 'Priya Patel',
      company: 'StartupHub',
      role: 'Founder',
      review:
        'From setup to production in days. The support team is incredibly responsive and knowledgeable.',
      rating: 5,
      avatar: 'icon3'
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
              <img src={avatarMap[testimonial.avatar]} alt={testimonial.name} className="avatar" />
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

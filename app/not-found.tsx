import Link from 'next/link';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section style={{ 
      minHeight: '60vh', 
      display: 'flex', 
      alignItems: 'center',
      background: 'var(--gradient-hero)' 
    }}>
      <Container>
        <div style={{ textAlign: 'center', color: '#FFFFFF', maxWidth: '600px', margin: '0 auto' }}>
          <h1 className="text-display" style={{ marginBottom: '16px' }}>404</h1>
          <h2 className="text-h3" style={{ marginBottom: '24px', color: 'rgba(255,255,255,0.85)' }}>
            Page Not Found
          </h2>
          <p className="text-body-lg" style={{ 
            color: 'rgba(255,255,255,0.7)', 
            marginBottom: '40px',
            lineHeight: 1.6,
          }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved. 
            Let&apos;s get you back on track.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button href="/" variant="primary" size="large">
              Return Home
            </Button>
            <Button href="/contact" variant="secondary" size="large" className="whiteOutlineBtn" style={{ borderColor: '#FFFFFF', color: '#FFFFFF' }}>
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

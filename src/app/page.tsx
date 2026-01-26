'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Brain, Music, TrendingUp, Shield, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#0B0E14', color: '#F9FAFB', position: 'relative', overflow: 'hidden' }}>
      {/* Animated Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: '-10rem',
          width: '24rem',
          height: '24rem',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute',
          top: '25%',
          right: 0,
          width: '24rem',
          height: '24rem',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent)',
          filter: 'blur(60px)',
        }} />
      </div>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(15, 18, 32, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              borderRadius: '1rem',
              background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Sparkles style={{ width: '1.75rem', height: '1.75rem', color: 'white' }} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                EchoMind
              </h1>
              <p style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>Emotional Wellness</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link href="/auth/login" style={{ padding: '0.75rem 2rem', color: '#D1D5DB', textDecoration: 'none', fontWeight: 500 }}>
              Sign In
            </Link>
            <Link href="/auth/signup" style={{
              padding: '0.75rem 2rem',
              background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
              borderRadius: '1rem',
              color: 'white',
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 10px 30px rgba(168, 85, 247, 0.3)',
            }}>
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8rem 2rem 5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            padding: '0.5rem 1.5rem',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '9999px',
            marginBottom: '2rem',
            border: '1px solid rgba(255,255,255,0.1)',
          }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ✨ Your Personal Mental Wellness Companion
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', fontWeight: 'bold', lineHeight: 1.1, marginBottom: '2rem' }}>
            Turn feelings<br />
            into <span style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>music</span>
          </h1>

          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 600, color: '#D1D5DB', marginBottom: '2.5rem' }}>
            Turn your days into memories
          </h2>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: '#9CA3AF', marginBottom: '3.5rem', maxWidth: '800px', margin: '0 auto 3.5rem', lineHeight: 1.7 }}>
            Write how you feel, discover music that matches your mood, and build a beautiful timeline of your emotional journey
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', marginBottom: '4rem' }}>
            <Link href="/dashboard" style={{
              padding: '1.25rem 3rem',
              background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
              borderRadius: '1rem',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '1.25rem',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              boxShadow: '0 20px 40px rgba(168, 85, 247, 0.4)',
              transition: 'transform 0.2s',
            }}>
              Try Demo Now
              <ArrowRight style={{ width: '1.5rem', height: '1.5rem' }} />
            </Link>

            <Link href="/auth/signup" style={{
              padding: '1.25rem 3rem',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(10px)',
              borderRadius: '1rem',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '1.25rem',
              textDecoration: 'none',
              border: '2px solid rgba(255,255,255,0.2)',
              transition: 'background 0.2s',
            }}>
              Start Free
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', justifyContent: 'center', color: '#9CA3AF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>🔒</span>
              <span style={{ fontWeight: 500 }}>100% Private</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>🧠</span>
              <span style={{ fontWeight: 500 }}>AI-Powered</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.25rem' }}>📈</span>
              <span style={{ fontWeight: 500 }}>Track Progress</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '8rem 2rem', background: 'linear-gradient(to bottom, #0B0E14, #0F1220, #0B0E14)', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              How It <span style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Works</span>
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#9CA3AF', maxWidth: '600px', margin: '0 auto' }}>
              Three simple steps to transform your emotional wellness journey
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {[
              { icon: Brain, step: '01', title: 'Express Yourself', desc: 'Write freely about your feelings. Our advanced AI analyzes your text to understand your emotional state with empathy and accuracy.', color: '#A855F7' },
              { icon: Music, step: '02', title: 'Discover Music', desc: 'Get personalized music recommendations perfectly matched to your mood. Let music be your companion through every emotion.', color: '#3B82F6' },
              { icon: TrendingUp, step: '03', title: 'Track & Grow', desc: 'Build your emotional timeline, gain deep insights, and watch your mental wellness journey unfold beautifully over time.', color: '#EC4899' },
            ].map((step) => (
              <div key={step.step} style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(20px)',
                borderRadius: '1.5rem',
                padding: '2.5rem',
                border: '1px solid rgba(255,255,255,0.1)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontSize: '4.5rem', fontWeight: 'bold', opacity: 0.05 }}>
                  {step.step}
                </div>

                <div style={{
                  width: '5rem',
                  height: '5rem',
                  borderRadius: '1rem',
                  background: `${step.color}30`,
                  border: `3px solid ${step.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '2rem',
                  boxShadow: `0 0 30px ${step.color}40`,
                }}>
                  <step.icon style={{ width: '2.5rem', height: '2.5rem', color: step.color }} />
                </div>

                <h3 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem' }}>{step.title}</h3>
                <p style={{ fontSize: '1.125rem', color: '#9CA3AF', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '8rem 2rem', position: 'relative', zIndex: 1 }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          borderRadius: '3rem',
          padding: '4rem',
          textAlign: 'center',
          border: '2px solid rgba(255,255,255,0.1)',
          boxShadow: '0 0 80px rgba(168, 85, 247, 0.3)',
        }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 'bold', marginBottom: '2rem' }}>
            Ready to understand yourself better?
          </h2>
          <p style={{ fontSize: '1.5rem', color: '#9CA3AF', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Join thousands who are transforming their emotional wellness journey
          </p>
          <Link href="/auth/signup" style={{
            padding: '1.5rem 4rem',
            background: 'linear-gradient(135deg, #A855F7, #3B82F6)',
            borderRadius: '1rem',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.5rem',
            textDecoration: 'none',
            display: 'inline-block',
            boxShadow: '0 20px 40px rgba(168, 85, 247, 0.5)',
          }}>
            Start Free Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem 2rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', color: '#6B7280', position: 'relative', zIndex: 1 }}>
        <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>© 2026 EchoMind. Your emotional companion.</p>
        <p>Built with care for your mental wellness 💜</p>
      </footer>
    </div>
  );
}

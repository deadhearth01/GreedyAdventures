import type { Metadata } from 'next';
import Scaffold from '@/components/ui/Scaffold';
import { IMG } from '@/lib/images';

export const metadata: Metadata = { title: 'Learn Skydiving' };

export default function LearnPage() {
  return (
    <Scaffold
      eyebrow="CERTIFICATIONS / USPA PATH"
      title="From first jump to licensed jumper."
      lead="Structured, USPA-certified training that takes you from ground school to solo jumps — personally guided by Anubhav and certified instructors."
      heroImage={IMG.hero}
      blocks={[
        { hud: 'AFF · 85,800 THB', title: 'AFF Course', body: 'Ground school, a tandem jump, then AFF Levels 1–7 with USPA-certified instruction. All gear included.' },
        { hud: 'A-LICENSE · 155,800 THB', title: 'USPA A-License', body: 'The complete program to your license — including 4 coach jumps and your check-out dive.' },
        { hud: 'ONE-TO-ONE', title: 'Skydive Consulting', body: 'Personalised guidance to plan your skydiving journey around your goals, budget and comfort level.' },
      ]}
      note="Courses are high-intent decisions — talk to us first. Every enquiry goes straight to WhatsApp, never a blind checkout."
    />
  );
}

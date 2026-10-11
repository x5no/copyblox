
import React from 'react';
import InformationLayout from '@/components/InformationLayout';
import { MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <InformationLayout>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div>
          <MessageSquare className="mb-6 h-8 w-8 text-primary" aria-hidden="true" />
          <h1 className="mb-5 text-4xl font-semibold sm:text-5xl">Contact us</h1>
          <p className="max-w-sm leading-7 text-muted-foreground">Questions, feedback, or something on your mind?</p>
          <Link to="/cookie-policy" className="mt-8 inline-block text-sm text-primary underline underline-offset-4">Read our cookie policy</Link>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Name</label>
            <input id="contact-name" type="text" autoComplete="name" className="h-12 w-full rounded-md border border-input bg-secondary/50 px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" required />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email</label>
            <input id="contact-email" type="email" autoComplete="email" className="h-12 w-full rounded-md border border-input bg-secondary/50 px-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" required />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message</label>
            <textarea id="contact-message" className="min-h-[180px] w-full resize-y rounded-md border border-input bg-secondary/50 p-4 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring" required />
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto">Send message <Send /></Button>
        </form>
      </div>
    </InformationLayout>
  );
};

export default Contact;

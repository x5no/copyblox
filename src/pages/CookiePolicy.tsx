import { Cookie, LockKeyhole, SlidersHorizontal, Video } from "lucide-react";
import InformationLayout from "@/components/InformationLayout";

const categories = [
  { icon: LockKeyhole, title: "Account sessions", body: "Browser storage is used to retain your signed-in session. This allows account pages to recognize you without requiring a new sign-in on every visit." },
  { icon: SlidersHorizontal, title: "Preferences", body: "The sidebar component can store its open or closed state in a cookie named sidebar:state for 30 days. A sound preference is saved in local storage and remains until it is changed or cleared." },
  { icon: Video, title: "Embedded videos and external services", body: "Tutorial pages may load YouTube videos. YouTube may use cookies or similar technologies under its own policies. Fonts are loaded from Google, and hosting and connected services receive technical information when your browser connects to them." },
];

export default function CookiePolicy() {
  return (
    <InformationLayout>
      <div className="max-w-3xl">
        <div className="mb-5 flex items-center gap-3 text-primary"><Cookie className="h-6 w-6" /><span className="text-sm font-medium">Privacy & browser storage</span></div>
        <h1 className="mb-5 text-4xl font-semibold sm:text-5xl">Cookie policy</h1>
        <p className="mb-3 text-lg leading-8 text-muted-foreground">How Copyblox uses cookies and similar technologies.</p>
        <p className="mb-12 text-sm text-muted-foreground">Last updated: 11 October 2026</p>
        <section className="border-t border-border py-8">
          <h2 className="mb-3 text-xl font-semibold">What are cookies?</h2>
          <p className="leading-7 text-muted-foreground">Cookies are small pieces of information stored by your browser. Local storage is a similar technology that saves information on your device. These technologies can remember account sessions and preferences.</p>
        </section>
        {categories.map(({ icon: Icon, title, body }) => (
          <section key={title} className="grid grid-cols-[24px_1fr] gap-4 border-t border-border py-8">
            <Icon className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
            <div><h2 className="mb-3 text-xl font-semibold">{title}</h2><p className="leading-7 text-muted-foreground">{body}</p></div>
          </section>
        ))}
        <section className="border-t border-border py-8">
          <h2 className="mb-3 text-xl font-semibold">Your choices</h2>
          <p className="leading-7 text-muted-foreground">You can block or delete cookies and clear local storage through your browser’s privacy settings. Clearing account storage may sign you out; clearing preference storage may reset your settings. Blocking third-party cookies may affect embedded videos.</p>
          <p className="mt-4 leading-7 text-muted-foreground">This policy does not introduce a consent manager or change existing storage behavior. Third-party storage can vary by service, browser settings, and the page you visit.</p>
        </section>
        <section className="border-t border-border py-8">
          <h2 className="mb-3 text-xl font-semibold">Protect your account</h2>
          <p className="leading-7 text-muted-foreground">Account-session cookies can grant access to an account. Do not paste another service’s session cookies into websites, forms, or messages. They are not the same as ordinary display preferences.</p>
        </section>
      </div>
    </InformationLayout>
  );
}
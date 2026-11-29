import Link from "next/link";
import { ApMark } from "../brand/ApMark";
import { NewsletterForm } from "../forms/NewsletterForm";
import { SITE } from "@/lib/data/site";
import { getSiteSeo } from "@/lib/sanity";
import { Socials } from "../shared/Socials";
import { CookieSettingsButton } from "../shared/CookieConsent";

export async function Footer() {
  const site = await getSiteSeo();
  const email = site.email ?? SITE.email;
  const linkedin = site.linkedin ?? SITE.linkedin;
  const instagram = site.instagram ?? SITE.instagram;
  return (
    <footer id="newsletter">
      <div className="fwm" aria-hidden="true">
        <ApMark tone="dark" />
      </div>

      <div className="wrap nl7">
        <div>
          <h5>Newsletter</h5>
          <h4>{site.newsletterHeading ?? "One operator\u2019s letter. Every week."}</h4>
          <p>
            {site.newsletterText ??
              "Playbooks, margins, and field notes on building profitable businesses in India. No motivation, only method."}
          </p>
        </div>
        <NewsletterForm />
      </div>

      <div className="wrap ft7">
        <div>
          <Link href="/" className="logo" aria-label="Ap">
            <ApMark tone="dark" />
          </Link>
          <p>
            {site.footerAbout ??
              "I work with founders as a business mentor and advisor, helping them build businesses that are profitable, scalable and built to last."}
          </p>
          <span className="motto">0 → 1 → Scale</span>
        </div>

        <div>
          <h5>Programs &amp; Services</h5>
          <Link href="/business-advisory">Business Advisory &amp; Consultation</Link>
          <Link href="/business-coaching">Business Coaching</Link>
          <Link href="/mentorship">Business Mentorship</Link>
          <Link href="/workshops">Business Workshops</Link>
          <Link href="/speaking">Speaker</Link>
          <Link href="/about">About</Link>
        </div>

        <div>
          <h5>Knowledge Hub</h5>
          <Link href="/knowledge-hub">Blogs</Link>
          <Link href="/knowledge-hub?cat=Case%20Studies">Case Studies</Link>
          <Link href="/about#hear">Featured Media</Link>
          <a href="#newsletter">Newsletter</a>
          <Link href="/contact">Contact</Link>
        </div>

        <div>
          <h5>Connect</h5>
          <a href={`mailto:${email}`}>{email}</a>
          <Socials
            links={[
              { name: "LinkedIn", href: linkedin },
              { name: "Instagram", href: instagram },
              { name: "YouTube", href: site.youtube ?? SITE.youtube },
              { name: "Substack", href: site.substack ?? SITE.substack },
              { name: "Twitter / X", href: site.twitter ?? SITE.twitter },
            ]}
          />
        </div>
      </div>

      <div className="fb">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Anjan Prasad. All rights reserved.</span>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

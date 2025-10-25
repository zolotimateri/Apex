import { Link } from "wouter";
import { Instagram, Youtube } from "lucide-react";
import { SiSubstack } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <h3 className="text-lg font-serif font-medium mb-4 text-foreground">
              Apex Preparedness
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Preparedness, elevated. Luxury gear and gourmet survival food for
              those who plan ahead.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">
              About
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about">
                  <a
                    data-testid="link-footer-about"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Our Story
                  </a>
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  data-testid="link-footer-mission"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Mission
                </a>
              </li>
              <li>
                <a
                  href="#"
                  data-testid="link-footer-team"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Team
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">
              Support
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  data-testid="link-footer-contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  data-testid="link-footer-faq"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  data-testid="link-footer-shipping"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Shipping
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4 text-foreground">
              Connect
            </h4>
            <div className="flex items-center gap-4 mb-6">
              <a
                href="#"
                data-testid="link-social-instagram"
                className="text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 p-2 rounded-md"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                data-testid="link-social-youtube"
                className="text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 p-2 rounded-md"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                data-testid="link-social-substack"
                className="text-muted-foreground hover:text-foreground transition-colors hover-elevate active-elevate-2 p-2 rounded-md"
                aria-label="Substack"
              >
                <SiSubstack className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Apex Preparedness. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              data-testid="link-footer-privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              data-testid="link-footer-terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

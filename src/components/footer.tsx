import Link from 'next/logo';
import { Logo } from '@/components/logo';
import { Twitter, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Logo />
          <p className="max-w-md mx-auto mt-4 text-muted-foreground">
            Connecting talent with opportunity.
          </p>
          <div className="flex justify-center mt-6">
            <a href="#" className="mx-3 text-muted-foreground hover:text-primary" aria-label="Facebook">
              <Facebook size={20} />
            </a>
            <a href="#" className="mx-3 text-muted-foreground hover:text-primary" aria-label="Twitter">
              <Twitter size={20} />
            </a>
            <a href="#" className="mx-3 text-muted-foreground hover:text-primary" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <hr className="my-10" />

        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} ConnectSphere. All Rights Reserved.</p>
          <div className="flex mt-3 -mx-2 sm:mt-0">
            <a href="#" className="mx-2 text-sm text-muted-foreground hover:text-primary">Terms of Service</a>
            <span className="text-muted-foreground">|</span>
            <a href="#" className="mx-2 text-sm text-muted-foreground hover:text-primary">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

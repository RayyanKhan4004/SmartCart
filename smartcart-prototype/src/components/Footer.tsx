import Link from "next/link";
import { ShoppingCart, Globe, AtSign, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <ShoppingCart className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">
                Smart<span className="text-primary">Cart</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Shop Together. Save Together. Grow Together. A collaborative e-commerce platform.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/group-buy" className="hover:text-primary transition-colors">Group Buy</Link></li>
              <li><Link href="/split-buy" className="hover:text-primary transition-colors">Split Buy</Link></li>
              <li><Link href="/gifting" className="hover:text-primary transition-colors">Birthday Gifting</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-md bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors">
                <Globe className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-md bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors">
                <AtSign className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-md bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2024 SmartCart Collective. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

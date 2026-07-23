import { Link } from "@tanstack/react-router";
import { GraduationCap, Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 px-4 pb-6">
      <div className="glass mx-auto max-w-6xl rounded-3xl p-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold text-primary">AlumniConnect</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Bridging generations of graduates through mentorship, opportunities, and lifelong
              community.
            </p>
            <div className="mt-4 flex gap-2">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-white/60 text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-primary">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-primary">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/login" className="hover:text-primary">Log in</Link></li>
              <li><Link to="/register" className="hover:text-primary">Register</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/40 pt-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} AlumniConnect University. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

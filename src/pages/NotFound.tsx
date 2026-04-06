import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1 px-3 py-8 sm:px-5 sm:py-12">
        <div className="surface-panel mx-auto max-w-3xl rounded-[2rem] px-6 py-16 text-center sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">404</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
            The page you tried to open does not exist, may have moved, or is no longer available.
          </p>
          <Button asChild className="mt-6">
            <Link to="/">Return to Store</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;

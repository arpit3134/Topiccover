import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-32 flex flex-col items-center text-center">
      <h1 className="font-serif text-6xl md:text-8xl font-bold tracking-tight text-foreground mb-6">
        404
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-md">
        We couldn't find the page you're looking for.
      </p>
      <Link 
        to="/" 
        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 py-2"
      >
        Return Home
      </Link>
    </div>
  );
}

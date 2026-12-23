import { Link } from "react-router-dom";
import { Button } from "@/components/ui";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center p-8">
      <p className="text-8xl font-bold text-primary/20 mb-4">404</p>
      <h1 className="text-2xl font-bold text-text mb-2">Page Not Found</h1>
      <p className="text-sm text-text-secondary mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex items-center gap-3">
        <Link to="/dashboard">
          <Button>
            <Home className="h-4 w-4" />
            Go to Dashboard
          </Button>
        </Link>
        <Button variant="outline" onClick={() => window.history.back()}>
          <ArrowLeft className="h-4 w-4" />
          Go Back
        </Button>
      </div>
    </div>
  );
}

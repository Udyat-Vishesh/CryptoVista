import { useLocation } from "wouter";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex w-full items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center justify-center space-y-6 max-w-md text-center">
        <AlertCircle className="h-16 w-16 text-destructive" />
        
        <h1 className="text-4xl font-bold tracking-tight">404</h1>
        <p className="text-muted-foreground text-lg">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Button onClick={() => setLocation("/")} size="lg" className="mt-4">
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ErrorMonsoonArt } from "../../assets/art/PageArt";
import { Button } from "../../components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="relative overflow-hidden rounded-[24px] max-w-xl w-full text-center kerala-card">
        <ErrorMonsoonArt className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative bg-coconut-900/55 px-8 py-16">
          <p className="text-gold-300 text-sm font-medium mb-2">404</p>
          <h1 className="font-display text-2xl text-white mb-3">This page has drifted with the monsoon.</h1>
          <p className="text-white/80 text-sm mb-6">The page you're looking for doesn't exist or may have moved.</p>
          <Link to="/home">
            <Button variant="secondary">Back to home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

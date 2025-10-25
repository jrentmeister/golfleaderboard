import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Trophy, Users, Activity } from "lucide-react";
import heroImage from "@assets/generated_images/Championship_golf_course_landscape_a989a3d0.png";

export default function Hero() {
  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[70vh] md:h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(18, 45, 30, 0.7), rgba(18, 45, 30, 0.85)), url(${heroImage})`,
        }}
      >
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6" data-testid="text-hero-title">
            Championship Leaderboard
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Live tournament scoring for events with 100+ teams. Real-time updates, no more guessing who's leading.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/create-event">
              <Button size="lg" variant="default" className="bg-accent text-accent-foreground hover:bg-accent border-accent-border" data-testid="button-host-tournament">
                <Trophy className="w-5 h-5 mr-2" />
                Host Tournament
              </Button>
            </Link>
            <Link href="/leaderboard">
              <Button
                size="lg"
                variant="outline"
                className="backdrop-blur-md bg-white/20 text-white border-white/30 hover:bg-white/30"
                data-testid="button-view-leaderboard"
              >
                <Activity className="w-5 h-5 mr-2" />
                View Leaderboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">
            Tournament-Grade Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Live Updates</h3>
              <p className="text-muted-foreground">
                Instant score updates broadcast to all participants. See changes as they happen on the course.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Unlimited Teams</h3>
              <p className="text-muted-foreground">
                Support for 100+ teams with automatic ranking and sorting. Perfect for large charity tournaments.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Championship Style</h3>
              <p className="text-muted-foreground">
                Elegant presentation inspired by The Open Championship. Make your event feel prestigious.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

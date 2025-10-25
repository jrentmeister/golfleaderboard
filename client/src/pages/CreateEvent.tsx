import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import EventForm from "@/components/EventForm";
import type { EventData } from "@/components/EventForm";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Event } from "@shared/schema";

export default function CreateEvent() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const createEventMutation = useMutation({
    mutationFn: async (eventData: EventData) => {
      return await apiRequest<Event>("/api/events", {
        method: "POST",
        body: JSON.stringify(eventData),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: (event) => {
      toast({
        title: "Tournament Created!",
        description: `${event.name} has been set up successfully.`,
      });
      setTimeout(() => {
        setLocation("/add-teams");
      }, 1500);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create tournament. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEventCreated = (eventData: EventData) => {
    createEventMutation.mutate(eventData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 px-4">
        <EventForm onSubmit={handleEventCreated} />
      </main>
    </div>
  );
}

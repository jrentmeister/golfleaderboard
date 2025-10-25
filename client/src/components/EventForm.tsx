import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "lucide-react";
import type { GolfCourse } from "@shared/schema";

interface EventFormProps {
  onSubmit?: (eventData: EventData) => void;
}

export interface EventData {
  name: string;
  courseName: string;
  courseId?: string;
  date: string;
  par: number;
}

export default function EventForm({ onSubmit }: EventFormProps) {
  const [formData, setFormData] = useState<EventData>({
    name: "",
    courseName: "",
    date: "",
    par: 72,
  });

  const { data: golfCourses, isLoading } = useQuery<GolfCourse[]>({
    queryKey: ["/api/golf-courses"],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Event created:", formData);
    onSubmit?.(formData);
  };

  const handleChange = (field: keyof EventData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCourseSelect = (courseId: string) => {
    const selectedCourse = golfCourses?.find((c) => c.id === courseId);
    if (selectedCourse) {
      setFormData((prev) => ({
        ...prev,
        courseId: selectedCourse.id,
        courseName: selectedCourse.name,
        par: selectedCourse.par,
      }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="form-create-event">
      <CardHeader>
        <CardTitle className="text-3xl font-serif">Create Tournament</CardTitle>
        <CardDescription>Set up your golf tournament event details</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="eventName">Tournament Name</Label>
            <Input
              id="eventName"
              placeholder="e.g., Spring Classic Championship"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              data-testid="input-event-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="courseName">Golf Course</Label>
            <Select
              value={formData.courseId}
              onValueChange={handleCourseSelect}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="select-course">
                <SelectValue placeholder={isLoading ? "Loading courses..." : "Select a golf course"} />
              </SelectTrigger>
              <SelectContent>
                {golfCourses?.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name} - {course.city}, {course.state} (Par {course.par})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="eventDate">Event Date</Label>
            <div className="relative">
              <Input
                id="eventDate"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange("date", e.target.value)}
                required
                data-testid="input-event-date"
              />
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="par">Course Par</Label>
            <Input
              id="par"
              type="number"
              min="54"
              max="90"
              value={formData.par}
              onChange={(e) => handleChange("par", parseInt(e.target.value))}
              required
              data-testid="input-par"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" data-testid="button-create-event">
            Create Tournament
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

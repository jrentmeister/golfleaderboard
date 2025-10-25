import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import type { InsertGolfCourse, GolfCourse } from '@shared/schema';

/**
 * Hook to fetch all golf courses
 */
export function useGolfCourses() {
  return useQuery({
    queryKey: ['golf-courses'],
    queryFn: () => apiClient.getAllGolfCourses(),
    staleTime: 24 * 60 * 60 * 1000, // 24 hours - courses don't change often
  });
}

/**
 * Hook to fetch a specific golf course by ID
 */
export function useGolfCourse(courseId: string) {
  return useQuery({
    queryKey: ['golf-courses', courseId],
    queryFn: () => apiClient.getGolfCourse(courseId),
    enabled: !!courseId, // Only run query if courseId is provided
  });
}

/**
 * Hook to create a new golf course
 */
export function useCreateGolfCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InsertGolfCourse) => apiClient.createGolfCourse(data),
    onSuccess: () => {
      // Invalidate and refetch golf courses list
      queryClient.invalidateQueries({ queryKey: ['golf-courses'] });
    },
  });
}

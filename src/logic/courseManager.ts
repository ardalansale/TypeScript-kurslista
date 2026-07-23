import type { CourseInfo } from '../types/CourseInfo';
import { loadCourses, saveCourses } from '../storage/courseStorage';

export function getAllCourses(): CourseInfo[] {
    return loadCourses();
}

export function addCourse(newCourse: CourseInfo): string | null {
    const courses = loadCourses();

  // Validering av unik kurskod
    if (courses.some(course => course.code === newCourse.code)) {
        return 'Kurskoden finns redan.';
    }

  // Validering av progression
    if (!['A', 'B', 'C'].includes(newCourse.progression)) {
        return 'Progression måste vara A, B eller C.';
    }

    courses.push(newCourse);
    saveCourses(courses);

    return null; // null betyder inga fel
}

export function deleteCourse(code: string): void {
    const courses = loadCourses();
    const updated = courses.filter(course => course.code !== code);
    saveCourses(updated);
}

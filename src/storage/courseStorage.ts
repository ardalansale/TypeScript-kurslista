import type { CourseInfo } from '../types/CourseInfo';

const STORAGE_KEY = 'courses';

export function loadCourses(): CourseInfo[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) as CourseInfo[] : [];
}

export function saveCourses(courses: CourseInfo[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

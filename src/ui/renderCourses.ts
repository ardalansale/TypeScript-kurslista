import type { CourseInfo } from '../types/CourseInfo';
import { deleteCourse } from '../logic/courseManager';

export function renderCourses(courses: CourseInfo[]): void {
    const list = document.getElementById('courseList') as HTMLUListElement;
    list.innerHTML = '';

    courses.forEach(course => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${course.code}</strong> – ${course.name} (${course.progression})
            <a href="${course.syllabus}" target="_blank">Kursplan</a>
            <button data-code="${course.code}" class="delete-btn">
            <span class="iconify" data-icon="mdi:trash-can-outline" data-width="18"></span>
            Radera
            </button>


        `;

        li.querySelector('button')!.addEventListener('click', () => {
        deleteCourse(course.code);
        renderCourses(courses.filter(c => c.code !== course.code));
        });

        list.appendChild(li);
    });
}

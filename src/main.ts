import type { CourseInfo } from './types/CourseInfo';
import { getAllCourses, addCourse } from './logic/courseManager';
import { renderCourses } from './ui/renderCourses';
import './style.css';

const form = document.getElementById('courseForm') as HTMLFormElement;

let courses = getAllCourses();
renderCourses(courses);

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const code = (document.getElementById('code') as HTMLInputElement).value;
  const name = (document.getElementById('name') as HTMLInputElement).value;
  const progression = (document.getElementById('progression') as HTMLSelectElement).value as 'A' | 'B' | 'C';
  const syllabus = (document.getElementById('syllabus') as HTMLInputElement).value;

  const newCourse: CourseInfo = { code, name, progression, syllabus };

  const error = addCourse(newCourse);

  if (error) {
    alert(error);
    return;
  }

  courses = getAllCourses();
  renderCourses(courses);

  form.reset();
});

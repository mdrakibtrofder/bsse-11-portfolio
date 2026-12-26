import { Component, HostListener } from '@angular/core';
import { Student } from '../student';
import { StudentService } from '../student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css'],
})
export class StudentListComponent {
  students: Student[] = this.studentService.getStudents();
  filtered: Student[] = this.students;
  selected: Student | null = null;
  query = '';
  year = new Date().getFullYear();

  constructor(private studentService: StudentService) {}

  trackByRoll(_index: number, student: Student): string {
    return student.roll;
  }

  applyFilter(value: string): void {
    this.query = value;
    const q = value.trim().toLowerCase();
    this.filtered = q
      ? this.students.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.roll.includes(q) ||
            s.tagline.toLowerCase().includes(q)
        )
      : this.students;
  }

  open(student: Student): void {
    this.selected = student;
    document.body.classList.add('no-scroll');
  }

  close(): void {
    this.selected = null;
    document.body.classList.remove('no-scroll');
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selected) {
      this.close();
    }
  }

  facebookUrl(student: Student): string {
    return 'https://www.facebook.com/' + student.facebook;
  }

  githubUrl(student: Student): string {
    return 'https://github.com/' + student.github;
  }

  linkedinUrl(student: Student): string {
    return 'https://www.linkedin.com/in/' + student.linkedin;
  }
}

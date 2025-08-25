import { Course } from "./2-course.js";
export class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID;
    this.name = name;
    this.courses = courses;
  }

  // เพิ่มรายวิชาใหม่
  addCourse(subject: string, grade: number): void {
    this.courses.push(new Course(subject, grade));
  }

  // คำนวณเกรดเฉลี่ย
  getAverage(): number {
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
    return this.courses.length > 0 ? total / this.courses.length : 0;
  }

  // แสดงข้อมูลนักศึกษา
  showInfo(): void {
    console.log(`\nรหัส: ${this.studentID}, ชื่อ: ${this.name}`);
    this.courses.forEach(c => console.log(`วิชา: ${c.subject}, เกรด: ${c.grade}`));
    console.log(`เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
  }
}
import { Student } from "./2-students.js";
import { Course } from "./2-course.js";

//3 คน คนละ 4 วิชา
const students: Student[] = [
  new Student(1, "SomNamNa", [
    new Course("Math", 3.5),
    new Course("English", 3.0),
    new Course("Science", 4.0),
    new Course("History", 2.5),
  ]),
  new Student(2, "SomRoi", [
    new Course("Math", 2.0),
    new Course("English", 2.5),
    new Course("Science", 3.0),
    new Course("PE", 4.0),
  ]),
  new Student(3, "SomLak", [
    new Course("Math", 4.0),
    new Course("English", 3.5),
    new Course("Science", 3.5),
    new Course("Art", 4.0),
  ])
];


// แสดงผลข้อมูลนักศึกษาทุกคน
console.log("\n=== ก่อนเพิ่มรายวิชา ===");
students.forEach(s => s.showInfo());

// เพิ่มรายวิชาใหม่ คนละ 1 วิชา
students[0].addCourse("Music", 3.5);
students[1].addCourse("Programming", 3.0);
students[2].addCourse("Economics", 3.5);

// แสดงผลอีกครั้ง
console.log("\n=== หลังเพิ่มรายวิชา ===");
students.forEach(s => s.showInfo());
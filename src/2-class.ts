import { Student , students } from "./2-students.js";
import { Course } from "./2-course.js";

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
class Course {
  subject: string;
  grade: number;

  constructor(subject: string, grade: number) {
    this.subject = subject;
    this.grade = grade;
  }
}

class Student {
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
interface Employee {
    id: string;
    name: string;
    position: string;
    salary: number;
};

const employees: Employee[] = [
    { id: '001', name: 'Somsak', position: 'Dev', salary  : 60000},
    { id: '002', name: 'Somsee', position: 'Manager', salary    : 55000 },
    { id: '003', name: 'Sompong', position: 'CEO', salary     : 80000 },
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("--- ข้อมูลพนักงานทั้งหมด ---");
employees.forEach(emp => {
  console.log(`${emp.id} - ${emp.name} (${emp.position}), เงินเดือน: ${emp.salary}`);
});

console.log("\n--- ค้นหาพนักงาน ---");
const searchName = "Somsak";
const result = findEmployeeByName(searchName);
if (result) {
  console.log(`พบพนักงาน: ${result.name}, ตำแหน่ง: ${result.position}, เงินเดือน: ${result.salary} บาท`);
} else {
  console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}
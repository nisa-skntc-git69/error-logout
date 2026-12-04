let isLoggedIn = true;  //กำหนดสถานะเริ่มต้นว่าผู้ใช้เข้าสู่ระบบแล้ว
function Logout() {     //สร้างฟังชันสำหรับออกจากระบบ
  isLoggedIn = false;   //เปลี่ยนสถานะจากtrueเป็นfalse
  return "Logged out";  //ส่งข้อความกลับว่าออกจากระบบสำเร็จ
}
Logout();               //เรียกใช้ฟังชันออกจากระบบ
console.log(isLoggedIn);  //แสดงสถานะผู้ใช้   

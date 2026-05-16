// 1) sumTo(n) — 1 dan n gacha yig‘indi
// Vazifa:
// sumTo(n) nomli function yozing. U n sonini qabul qiladi va 1 dan n gacha bo‘lgan sonlar
// yig‘indisini qaytarsin.

function sumTo(n) {
  if (n <= 0) return 0;
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumTo(5));

//====================================================================================================

// 2) isPrime(n) — tub son tekshirish
// Vazifa:
// isPrime(n) function yozing. U n sonini qabul qiladi va n tub son bo‘lsa true, aks holda
// false qaytarsin.
// Shartlar:
// ● Tub son: 1 dan katta va faqat 1 va o‘ziga bo‘linadigan son.
// ● n butun son bo‘ladi.
// ● n <= 1 bo‘lsa, false qaytaring.
// ● Juda katta tekshiruv qilmaslik uchun tekshiruvni i*i <= n usulida qiling (ixtiyoriy, lekin
// tavsiya).

function isPrime(n) {
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i * i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(isPrime(5));

// ======================================================================================================

// 3) reverseStr(str) — stringni teskari qilish
// Vazifa:
// reverseStr(str) function yozing. U str (string) qabul qiladi va stringni teskari qilib
// qaytarsin.
// Shartlar:
// ● split(), reverse(), join() ishlatmang.
// ● Loop (for) yoki while ishlatib bajaring.
// ● Natijani return qiling.

function referseStr(str) {
  let a = "";
  for (let i = str.length - 1; i >= 0; i--) {
    a += str[i];
  }
  return a;
}
console.log(referseStr("salom"));

// ==================================================================================================

// 4) countVowels(str) — unlilar sonini topish
// Vazifa:
// countVowels(str) function yozing. U str qabul qiladi va string ichidagi unlilar (a, e, i,
// o, u) sonini qaytarsin.
// Shartlar:
// ● Katta-kichik harflarni bir xil hisoblang (A ham a).
// ● Unlilar faqat: a, e, i, o, u.
// ● return son qaytarsin.
// ● regex ishlatish mumkin, lekin ishlatmasangiz ham bo‘ladi.

function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;

  const lowerStr = str.toLowerCase();

  for (let char of lowerStr) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Hello World"));

// ===============================================================================================

// 5) findMax(arr) — eng katta sonni topish
// Vazifa:
// findMax(arr) function yozing. U arr (sonlardan iborat array) qabul qiladi va eng katta sonni
// qaytarsin.
// Shartlar:
// ● Math.max() ishlatmang.
// ● Array bo‘sh bo‘lsa null qaytaring.
// ● arr ichida kamida bitta son bo‘lishi mumkin.
// ● Loop bilan toping.

function findMax(arr) {
  if (arr.length === 0) {
    return null;
  }
  let ab = arr[0];
  for (let num of arr) {
    if (num > ab) {
      ab = num;
    }
  }
  return ab;
}

console.log(findMax([1, 5, 3]));

// ===============================================================================================================================================
let students = [];

function createStudent(name, age, score) {
  if (!name || name.trim() === "") {
    return "Invalid name";
  }

  if (age < 5) {
    return "Invalid age";
  }

  if (score < 0 || score > 100) {
    return "Invalid score";
  }

  let id;
  if (students.length === 0) {
    id = 1;
  } else {
    id = students[students.length - 1].id + 1;
  }

  const newStudent = {
    id: id,
    name: name,
    age: age,
    score: score,
  };

  students.push(newStudent);
  return newStudent;
}
console.log(createStudent("Ali", 20, 85));

console.log(createStudent("Vali", 18, 92));
console.log(createStudent("", 15, 70));

// ==================================================================================================

// 6.2) READ — getStudentById(id)
// Vazifa:
// id bo‘yicha studentni topib qaytaring.
// Shartlar:
// ● topilsa student objectni return qiling.
// ● topilmasa null qaytaring

function getStudentById(id) {
  const student = students.find((s) => s.id === id);
  return student ? student : null;
}
console.log(getStudentById(4));

// ===============================================================================================

// 6.3) UPDATE — updateStudent(id, data)
// Vazifa:
// id bo‘yicha student toping va data ichidagi qiymatlar bilan yangilang.
// Shartlar:
// ● data ichida quyidagilar kelishi mumkin: name, age, score
// ● Faqat kelgan fieldlarni yangilang, qolganiga tegmang.
// ● Agar student topilmasa "Student not found" qaytaring.
// ● Yangilangan student objectni return qiling.
// ● Update paytida ham validatsiya bo‘lsin:

function updateStudent(id, data) {
  const student = students.find((s) => s.id === id);
  if (!student) {
    return "Student not found";
  }
  if (data.name !== undefined) {
    if (!data.name) {
      return "Invalid name";
    }
    student.name = data.name;
  }
  if (data.age !== undefined) {
    if (data.age < 5) {
      return "Invalid age";
    }
    student.age = data.age;
  }
  if (data.score !== undefined) {
    if (data.score < 0 || data.score > 100) {
      return "Invalid score";
    }
    student.score = data.score;
  }
  return student;
}
console.log(updateStudent(1, { name: "Alice", age: 21 }));
console.log(updateStudent(2, { score: 90 }));
console.log(updateStudent(3, { name: "Charlie" }));

// =================================================================================================

// 6.4) DELETE — deleteStudent(id)
// Vazifa:
// id bo‘yicha studentni o‘chiring.
// Shartlar:
// ● agar topilsa, arraydan o‘chirib, o‘chirilgan studentni return qiling
// ● topilmasa null qaytaring

let students1 = [
  { id: 1, name: "Eshmat", age: 20, score: 85 },
  { id: 2, name: "Toshmat", age: 22, score: 45 },
];

function deleteStudent(id) {
  const studentIndex = students1.findIndex((s) => s.id === id);

  if (studentIndex === -1) {
    return null;
  }

  const deletedStudent = students1.splice(studentIndex, 1)[0];

  return deletedStudent;
}
console.log(deleteStudent(4));

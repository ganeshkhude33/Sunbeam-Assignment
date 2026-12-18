function Student(id, name, email, course, marks, city, isActive) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.course = course;
    this.marks = marks;
    this.city = city;
    this.isActive = isActive;
}


const s1 = new Student(1, "Rahul Patil", "rahul@gmail.com", "MERN Stack", 85, "Pune", true)
const s2 = new Student(2, "Priya Sharma", "priya@gmail.com", "Java", 92, "Mumbai", true)
const s3 = new Student(3, "Amit Deshmukh", "amit@gmail.com", "Python", 68, "Pune", false)
const s4 = new Student(4, "Sneha Joshi", "sneha@gmail.com", "MERN Stack", 75, "Nashik", true)
const s5 = new Student(5, "Rohan Shinde", "rohan@gmail.com", "Java", 55, "Mumbai", true)
const s6 = new Student(6, "Neha Pawar", "neha@gmail.com", "Python", 88, "Pune", true)

const StudentArray = [s1, s2, s3, s4, s5, s6]
console.log("Display all student records.")
console.log(StudentArray)


const StudentArray2 = StudentArray.map(({
    name,
    email,
    course
}) => `${name}, ${email}, ${course}`)
console.log("Display only the name, email and course of each student using the map() method.")
console.log(StudentArray2)

const StudentArray3 = StudentArray.filter(({
    course
}) => {
    return `${course}` == "MERN Stack"
})
console.log("Display all students enrolled in the MERN Stack course using the filter() method.")
console.log(StudentArray3)

const StudentArray4 = StudentArray.filter(({ marks }) => { return marks > 75 })
console.log("Display all students who have scored more than 75 marks using the filter() method.")
console.log(StudentArray4)

const StudentArray5 = StudentArray.find(({ id }) => { return id == 3 })
console.log("Find the student whose ID is 3 using the find() method.")
console.log(StudentArray5)

const StudentArray6 = StudentArray.sort((a, b) => {
    return b.marks - a.marks
})
console.log("Display students sorted by marks in descending order.");
console.log(StudentArray6);

const StudentArray7 = StudentArray.map(({ name }) => {
    return name.toUpperCase()
})
console.log("Display the names of all students in uppercase using the map() method.")
console.log(StudentArray7)
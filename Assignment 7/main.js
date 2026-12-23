const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true
})

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM users WHERE userId = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users(name, email, password, phone, designation, role) VALUES (?,?,?,?,?,?)"
        const [rows] = await db.execute(sql, [name, email, password, phone, designation, role])
        return rows.insertId
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function updateUser(userId, name, phone, designation) {
    try {
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE userId = ?"
        const [rows] = await db.execute(sql, [name, phone, designation, userId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function updateUserStatus(userId, status) {
    try {
        const sql = "UPDATE users SET status = ?  WHERE userId = ?"
        const [rows] = await db.execute(sql, [status, userId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM users WHERE userId = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}




// ================= COURSES MANAGEMENT =================

// 1. Get All Courses
async function getAllCourses() {
    try {
        const sql = "SELECT * FROM courses"
        const [rows] = await db.execute(sql)
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 2. Get Course By ID
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE courseId = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 3. Create Course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `INSERT INTO courses
        (courseName, description, startDate, endDate, totalPlannedHours)
        VALUES (?, ?, ?, ?, ?)`

        const [rows] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours])

        return rows.insertId
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 4. Update Course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = `UPDATE courses
        SET courseName = ?, description = ?, startDate = ?,
        endDate = ?, totalPlannedHours = ?
        WHERE courseId = ?`

        const [rows] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])

        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 5. Update Course Status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE courseId = ?"
        const [rows] = await db.execute(sql, [status, courseId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 6. Delete Course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE courseId = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 7. Get Courses By Status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}




// ================= MODULES MANAGEMENT =================

// 1. Get All Modules
async function getAllModules() {
    try {
        const sql = "SELECT * FROM modules"
        const [rows] = await db.execute(sql)
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 2. Get Module By ID
async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE moduleId = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 3. Get Modules By Course
async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE courseId = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 4. Create Module
async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = `INSERT INTO modules
        (courseId, moduleName, description, plannedHours)
        VALUES (?, ?, ?, ?)`

        const [rows] = await db.execute(sql, [courseId, moduleName, description, plannedHours])

        return rows.insertId
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 5. Update Module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = `UPDATE modules
        SET moduleName = ?, description = ?, plannedHours = ?
        WHERE moduleId = ?`

        const [rows] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])

        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 6. Update Module Status
async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE moduleId = ?"
        const [rows] = await db.execute(sql, [status, moduleId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}


// 7. Delete Module
async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE moduleId = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR : ", err)
    }
}

async function main() {
    try {
        // const users = await getAllUsers()
        // console.log(users)

        // console.log("------------------------------------------------------")

        // const userId = await getUserById(3)
        // console.log(userId)

        // console.log("------------------------------------------------------")

        // const email = await getUserByEmail("rohit@gmail.com")
        // console.log(email)

        // console.log("------------------------------------------------------")

        // const insertUser = await createUser("Ganesh", "ganesh@gmail.com", "12345", "8446622317", "Student", "Student ")
        // console.log(insertUser)

        // console.log("------------------------------------------------------")

        // const update = await updateUser(1, "harsh", "9876543210", "developer")
        // console.log(update)

        // console.log("------------------------------------------------------")

        // const status = await updateUserStatus(1, "active")
        // console.log(status)

        // console.log("------------------------------------------------------")

        // const del = await deleteUser(1)
        // console.log(del)



        // Get All Courses
        // const courses = await getAllCourses()
        // console.log(courses)

        // // Get Course By ID
        // const course = await getCourseById(1)
        // console.log(course)

        // // Create Course
        // const insertCourse = await createCourse(
        //     "MERN Development",
        //     "Full Stack Development",
        //     "2026-12-25",
        //     "2027-06-25",
        //     300
        // )
        // console.log("Inserted Course ID : ", insertCourse)

        // // Update Course
        // const update = await updateCourse(
        //     1,
        //     "MERN Stack",
        //     "Full Stack Web Development",
        //     "2026-01-01",
        //     "2026-06-30",
        //     350
        // )
        // console.log("Updated Rows : ", update)

        // // Update Course Status
        // const status = await updateCourseStatus(1, "completed")
        // console.log("Updated Rows : ", status)

        // // Get Courses By Status
        // const courseStatus = await getCoursesByStatus("ongoing")
        // console.log(courseStatus)

        // // Delete Course
        // // const del = await deleteCourse(9)
        // // console.log("Deleted Rows : ", del)



        // Get All Modules
        const modules = await getAllModules()
        console.log(modules)

        // Get Module By ID
        const module = await getModuleById(101)
        console.log(module)

        // Get Modules By Course
        const courseModules = await getModulesByCourse(1)
        console.log(courseModules)

        // Create Module
        const insertModule = await createModule(
            1,
            "Express JS",
            "Backend Development",
            50
        )
        console.log("Inserted Module ID : ", insertModule)

        // Update Module
        const update = await updateModule(
            101,
            "HTML5",
            "Advanced HTML",
            35
        )
        console.log("Updated Rows : ", update)

        // Update Module Status
        const status = await updateModuleStatus(101, "in_progress")
        console.log("Updated Rows : ", status)

        // Delete Module
        // const del = await deleteModule(116)
        // console.log("Deleted Rows : ", del)
    } catch (err) {
        console.log("ERROR : ", err)
    } finally {
        await db.end()
    }
}

main()
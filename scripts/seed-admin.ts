import dbConnect from "../lib/dbConnect"
import Admin from "../lib/models/Admin"
import bcrypt from "bcryptjs"

async function seedAdmin() {
  try {
    await dbConnect()

    const email = process.env.ADMIN_EMAIL
    const rawPassword = process.env.ADMIN_PASSWORD_HASH

    if (!email || !rawPassword) {
      console.error("Please provide ADMIN_EMAIL and ADMIN_PASSWORD_HASH in your .env.local file.")
      process.exit(1)
    }

    // Check if the admin already exists
    const existingAdmin = await Admin.findOne({ email })
    if (existingAdmin) {
      console.log(`Admin user with email ${email} already exists.`)
      
      // Update password
      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(rawPassword, salt)
      existingAdmin.password = hashedPassword
      await existingAdmin.save()
      console.log("Updated admin password successfully!")
      process.exit(0)
    }

    // Hash the password and create the admin
    console.log(`Creating new admin user: ${email}`)
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(rawPassword, salt)

    await Admin.create({
      email,
      password: hashedPassword,
    })

    console.log("Admin user created successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Error creating admin user:", error)
    process.exit(1)
  }
}

seedAdmin()

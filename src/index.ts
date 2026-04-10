import express, { Request, Response } from "express"
import cors from "cors"
import mongoose, { model, Schema } from "mongoose"

mongoose
  .connect("mongodb://localhost:27017/customer_db_73")
  .then(() => {
    console.log("DB connected..!")
  })
  .catch((err) => console.error("Fail to connect DB..!"))

const app = express()

app.use(express.json())
app.use(cors())

interface Customer {
  id: number
  name: string
  age: number
  isAdmin: boolean
  email?: string // optional
}

const customerSchema = new Schema<Customer>({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  isAdmin: { type: Boolean, required: true },
  email: { type: String }
})

const CustomerModel = model<Customer>("Customers", customerSchema)

app.get("/api/v1/customer", async (req: Request, res: Response) => {
  try {
    const data = await CustomerModel.find()
    res.status(200).json({ message: "OK", data })
  } catch (err) {
    res.status(500).json({ message: "Fail to fetch customers..!", error: err })
  }
})

app.post("/api/v1/customer", async (req: Request, res: Response) => {
  try {
    const data = req.body
    const newCustomer = new CustomerModel({
      id: Date.now(),
      ...data
    })
    const savedCustomer = await newCustomer.save()
    res.status(201).json({ message: "Customer saved..!", data: savedCustomer })
  } catch (err) {
    res.status(500).json({ message: "Fail to save customer..!", error: err })
  }
})

app.listen(5000, () => {
  console.log("Server is running at port: 5000")
})

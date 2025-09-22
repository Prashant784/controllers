const express = require("express")
const app = express()

const productRoutes = require("./routes/productRoutes")

app.use(express.json())
app.use("/products", productRoutes)

app.use((req, res) => {
  res.status(404).send("Page not found")
})

app.listen(4000, () => {
  console.log("🚀 Server running at http://localhost:4000")
})

import express from "express"

const app = express()
const host = "127.0.0.1"
const port = 8000

app.get("/api/health", (_request, response) => {
    response.json({
        status: "ok",
        message: "The dojo is operational.",
    })
})

app.listen(port, host, (error) => {
    if (error) {
        throw error
    }

    console.log(`Ninja School API listening at http://${host}:${port}`)
})

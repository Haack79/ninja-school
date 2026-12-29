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

app.get("/api/racks/R-07/checks", (_request, response) => {
    response.json({
        rackId: "R-07",
        checks: ["Rack temperature", "UPS status", "Network link"],
    })
})

app.listen(port, host, (error) => {
    if (error) {
        throw error
    }

    console.log(`Ninja School API listening at http://${host}:${port}`)
})

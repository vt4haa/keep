import express from "express"
import {keepRouter} from "./controller/keepController.js";

const app = express()

async function main() {
    app.use (express.json())
    app.use('/api/keeps', keepRouter)

    app.use((req, res) => {
        res.status(404).json({message: 'Not Found'})
    })

    app.listen(3000, () => {
        console.log('Server is running on port 3000')
    })
}

main()
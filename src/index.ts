import express, { type Express, type Request, type Response } from 'express'
import 'dotenv/config'
const app: Express = express()

app.get('/', (req: Request, res: Response) => {
  console.log(`Hello ${process.env.WEATHER_API_KEY}`)
})

app.listen(3000)

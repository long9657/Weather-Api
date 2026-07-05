import express, { type Express, type Request, type Response } from 'express'
import 'dotenv/config'
import { getWeather } from './api'
const app: Express = express()

app.get('/', async (req: Request, res: Response) => {
  try {
    res.send(await getWeather({ location: 'London,UK' }))
  } catch (error) {
    console.log(error)
  }
})

app.listen(3000)

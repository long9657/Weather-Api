import express, { type Express, type Request, type Response } from 'express'
import 'dotenv/config'
import { getWeather } from './api'
const app: Express = express()

app.get('/:location', async (req: Request, res: Response) => {
  try {
    const { location } = req.params
    res.send(await getWeather({ location: location }))
  } catch (error) {
    console.log(error)
  }
})

app.get('/:location/:date1', async (req: Request, res: Response) => {
  try {
    const { location, date1 } = req.params
    res.send(await getWeather({ location: location, date1: date1 }))
  } catch (error) {
    console.log(error)
  }
})

app.get('/:location/:date1/:date2', async (req: Request, res: Response) => {
  try {
    const { location, date1, date2 } = req.params
    res.send(await getWeather({ location: location, date1: date1, date2: date2 }))
  } catch (error) {
    console.log(error)
  }
})

app.listen(3000)

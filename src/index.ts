import express, { NextFunction, type Express, type Request, type Response } from 'express'
import 'dotenv/config'
import { getWeather } from './api'
const app: Express = express()

app.get('/:location', async (req: Request, res: Response) => {
  const { location } = req.params
  res.send(await getWeather({ location: location }))
})

app.get('/:location/:date1', async (req: Request, res: Response) => {
  const { location, date1 } = req.params
  res.send(await getWeather({ location: location, date1: date1 }))
})

app.get('/:location/:date1/:date2', async (req: Request, res: Response) => {
  const { location, date1, date2 } = req.params
  res.send(await getWeather({ location: location, date1: date1, date2: date2 }))
})

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(err.status as any || 500).json({ status: err.status, message: err.message })
})

app.listen(3000)

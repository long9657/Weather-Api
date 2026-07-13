import http from './http'
import 'dotenv/config'

type WeatherParams = {
  location: string | string[]
  date1?: string | string[]
  date2?: string | string[]
}

export const getWeather = async ({ location, date1, date2 }: WeatherParams) => {
  const pathParts = [location]

  if (date1) pathParts.push(date1)
  if (date2) pathParts.push(date2)

  console.log(pathParts.join('/'))
  const respone = await http.get(pathParts.join('/'), {
    params: {
      key: process.env.WEATHER_API_KEY
    }
  })
  return respone.data
}

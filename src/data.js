import bmw from './assets/bmw.jpg'
import audi from './assets/audi.jpg'
import mercedes from './assets/mercedes.jpg'
import logoBmw from './assets/logo-bmw.jpg'
import logoAudi from './assets/logo-audi.jpg'
import logoMb from './assets/logo-mb.jpg'

export const CARS = [
  { id: 'bmw-530d', brand: 'BMW', model: '530d', name: 'BMW 530d', year: 2021, fuel: 'Diesel', km: 128000, price: 29900, rent: 95, city: 'Chișinău', img: bmw, logo: logoBmw, logoW: 30 },
  { id: 'audi-a6', brand: 'Audi', model: 'A6', name: 'Audi A6', year: 2022, fuel: 'Diesel', km: 96000, price: 34500, rent: 110, city: 'Chișinău', img: audi, logo: logoAudi, logoW: 42 },
  { id: 'mb-e', brand: 'Mercedes-Benz', model: 'E-Class', name: 'Mercedes-Benz E-Class', year: 2021, fuel: 'Diesel', km: 110000, price: 32000, rent: 105, city: 'Chișinău', img: mercedes, logo: logoMb, logoW: 30 },
]

export const BUDGETS = [
  { id: 'any', max: Infinity },
  { id: 'b30', max: 30000 },
  { id: 'b33', max: 33000 },
  { id: 'b40', max: 40000 },
]
export const DAY_BUDGETS = [
  { id: 'any', max: Infinity },
  { id: 'd100', max: 100 },
  { id: 'd110', max: 110 },
]
export const CITIES = ['Chișinău', 'Bălți', 'Cahul', 'Orhei', 'Ungheni']

export const eur = (n) => '€' + n.toLocaleString('en-US')

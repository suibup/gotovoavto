import { About } from '@/sections/About'
import { Advantages } from '@/sections/Advantages'
import { Booking } from '@/sections/Booking'
import { Contacts } from '@/sections/Contacts'
import { Hero } from '@/sections/Hero'
import { Reviews } from '@/sections/Reviews'
import { Services } from '@/sections/Services'

export default function Home() {
  return (
    <>
      <Hero />
      <Advantages />
      <Services />
      <About />
      <Booking />
      <Reviews />
      <Contacts />
    </>
  )
}

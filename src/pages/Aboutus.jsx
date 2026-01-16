import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const AboutUs = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        About Centre For Sight
      </h2>

      <p className="mt-6 text-gray-700 leading-relaxed max-w-3xl">
        Centre For Sight is India’s leading eye care network with
        30+ years of excellence, providing world-class ophthalmology
        services across the country.
      </p>

      <div className="mt-10 grid grid-cols-3 gap-6">
        <div className="p-6 bg-gray-50">Our Vision</div>
        <div className="p-6 bg-gray-50">Our Mission</div>
        <div className="p-6 bg-gray-50">Our Values</div>
      </div>
    </section>
    </>
  )
}

export default AboutUs

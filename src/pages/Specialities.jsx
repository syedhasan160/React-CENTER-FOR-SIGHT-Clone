import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Specialities = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Our Specialities
      </h2>

      <div className="grid grid-cols-3 gap-8 mt-10">
        {[
          "Cataract Surgery",
          "LASIK & Refractive",
          "Retina Services",
          "Glaucoma",
          "Cornea",
          "Pediatric Ophthalmology"
        ].map(item => (
          <div key={item} className="bg-white p-6 shadow">
            <h3 className="font-semibold">{item}</h3>
            <p className="text-sm text-gray-600 mt-2">
              Advanced treatment with world-class technology.
            </p>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Specialities

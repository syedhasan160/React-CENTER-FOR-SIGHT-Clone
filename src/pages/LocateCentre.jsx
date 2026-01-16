import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const LocateCentre = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Locate a Centre
      </h2>

      <div className="mt-8 flex gap-6">
        <select className="border p-3 w-64">
          <option>Select City</option>
        </select>

        <button className="bg-[#3b237b] text-white px-6">
          Find Centres
        </button>
      </div>

      <div className="mt-10 bg-gray-100 h-64 flex items-center justify-center">
        Map Placeholder
      </div>
    </section>
    </>
  )
}

export default LocateCentre

import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const FindSpecialist = () => {
  return (
    <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Find an Eye Specialist
      </h2>

      <div className="mt-8 grid grid-cols-3 gap-6">
        <select className="border p-3">
          <option>Select City</option>
        </select>

        <select className="border p-3">
          <option>Select Speciality</option>
        </select>

        <button className="bg-[#3b237b] text-white p-3">
          Search Doctors
        </button>
      </div>
    </section>
    </>
  )
}

export default FindSpecialist

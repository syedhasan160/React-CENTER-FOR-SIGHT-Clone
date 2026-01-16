import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const EducationTraining = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Education & Training
      </h2>

      <p className="mt-4 text-gray-700 max-w-3xl">
        Our education programs focus on training the next generation of eye care professionals.
      </p>

      <div className="grid grid-cols-3 gap-8 mt-10">
        <div className="bg-gray-50 p-6">
          Fellowship Programs
        </div>
        <div className="bg-gray-50 p-6">
          Clinical Training
        </div>
        <div className="bg-gray-50 p-6">
          Workshops & CMEs
        </div>
      </div>
    </section>
    </>
  )
}

export default EducationTraining

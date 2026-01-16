import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Careers = () => {
  return (
    <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Careers at Centre For Sight
      </h2>

      <p className="mt-4 text-gray-700 max-w-3xl">
        Join a team of dedicated professionals committed to transforming lives through better vision.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-8">
        <div className="p-6 bg-gray-50">
          <h3 className="font-semibold">Why Work With Us?</h3>
          <ul className="list-disc ml-5 mt-3 text-gray-600">
            <li>Clinical excellence</li>
            <li>Advanced technology</li>
            <li>Growth & learning</li>
          </ul>
        </div>

        <div className="p-6 bg-gray-50">
          <h3 className="font-semibold">Current Openings</h3>
          <p className="text-sm text-gray-600 mt-2">
            Ophthalmologists, Optometrists, Nurses, Admin Staff
          </p>
        </div>
      </div>
    </section>
    </>
  )
}

export default Careers

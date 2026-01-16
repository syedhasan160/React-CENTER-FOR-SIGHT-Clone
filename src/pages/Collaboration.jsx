import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Collaborations = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Collaborations & Partnerships
      </h2>

      <p className="mt-4 text-gray-600 max-w-3xl">
        We collaborate with hospitals, NGOs, corporates, and research institutions to expand access to quality eye care.
      </p>

      <div className="mt-10 grid grid-cols-3 gap-8">
        <div className="bg-gray-50 p-6">Hospital Partnerships</div>
        <div className="bg-gray-50 p-6">NGO Outreach Programs</div>
        <div className="bg-gray-50 p-6">Research Collaborations</div>
      </div>
    </section>
    </>
  )
}

export default Collaborations

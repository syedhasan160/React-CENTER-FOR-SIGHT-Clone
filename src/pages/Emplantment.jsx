import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Empanelments = () => {
  return (
    <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Empanelments
      </h2>

      <p className="mt-4 text-gray-700 max-w-3xl">
        We are empanelled with major insurance providers, government bodies, and corporate organizations.
      </p>

      <div className="grid grid-cols-4 gap-6 mt-10">
        {["CGHS", "ESIC", "TPA Partners", "Corporate Tie-ups"].map(item => (
          <div key={item} className="bg-white p-5 text-center shadow">
            {item}
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Empanelments

import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Investors = () => {
  return (
    <>
        <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Investor Relations
      </h2>

      <p className="mt-4 text-gray-700 max-w-3xl">
        Information for investors, stakeholders, and financial partners.
      </p>

      <div className="mt-10 grid grid-cols-3 gap-6">
        <div className="bg-white p-6 shadow">Annual Reports</div>
        <div className="bg-white p-6 shadow">Corporate Governance</div>
        <div className="bg-white p-6 shadow">Financial Highlights</div>
      </div>
    </section>
    </>
  )
}

export default Investors

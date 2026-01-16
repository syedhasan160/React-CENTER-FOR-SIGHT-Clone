import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"

const Media = () => {

  return (
    <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Media & Press
      </h2>

      <p className="mt-4 text-gray-600 max-w-3xl">
        Latest news, press releases, and media coverage related to Centre For Sight.
      </p>

      <div className="grid grid-cols-3 gap-8 mt-10">
        {[1,2,3].map(item => (
          <div key={item} className="bg-white p-6 shadow">
            <p className="text-sm text-gray-400">Press Release</p>
            <h3 className="font-semibold mt-2">
              Centre For Sight expands to new cities
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              Strengthening eye care access across India.
            </p>
          </div>
        ))}
      </div>
    </section>
        </>
  )
}

export default Media

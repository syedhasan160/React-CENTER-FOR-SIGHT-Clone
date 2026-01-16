import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const Blog = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Eye Care Blog
      </h2>

      <div className="grid grid-cols-3 gap-8 mt-10">
        {[1,2,3].map(i => (
          <div key={i} className="bg-white p-5 shadow">
            <h3 className="font-semibold">
              Tips for Healthy Eyes
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              Learn how to protect your vision.
            </p>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}

export default Blog

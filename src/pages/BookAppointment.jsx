import NavBar from "../components/NavBar"
import NavDetails from "../components/NavDetails"
import NavLogo from "../components/NavLogo"
const BookAppointment = () => {
  return (
        <>
    <NavDetails/>
    <NavLogo/>
    <NavBar/>
    <section className="px-20 py-16">
      <h2 className="text-3xl font-semibold text-[#3b237b]">
        Book an Appointment
      </h2>

      <form className="mt-8 grid grid-cols-2 gap-6 max-w-3xl">
        <input className="border p-3" placeholder="Full Name" />
        <input className="border p-3" placeholder="Phone Number" />
        <select className="border p-3">
          <option>Select Speciality</option>
        </select>
        <select className="border p-3">
          <option>Select City</option>
        </select>

        <button className="col-span-2 bg-[#ffcb06] p-3 font-semibold">
          Submit
        </button>
      </form>
    </section>
    </>
  )
}

export default BookAppointment

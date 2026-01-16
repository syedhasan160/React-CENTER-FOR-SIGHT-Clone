
const Cards2 = (props) => {
  return (
    <div className='flex mt-12'>
      <img src={props.pic} alt="" width={60} height={60} className='rounded-full ml-5'/>
      <div className='pl-2'>
        <h1>{props.name}</h1>
      <p>{props.title}</p>
      </div>
    </div>
  )
}

export default Cards2
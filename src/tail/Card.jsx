// src/tailwind/Card.jsx
function Card({ title, description, image }) {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white m-4 p-4">
      <img className="w-full h-48 object-cover rounded-lg" src={image} alt={title} />
      <div className="px-4 py-2">
        <h2 className="font-bold text-xl mb-2">{title}</h2>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
    </div>
  )
}

export default Card

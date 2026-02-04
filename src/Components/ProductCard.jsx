import ProductList from "./ProductList";


function ProductCard({image,title,price,stock}) {
  return (
    <div className="bg-white shadow p-4 hover:shadow-xl transition-all duration-200">
     <div className="flex items-center justify-center mb-2">
        <img src={image}  className="rounded-xl"/>
        </div>
      <h3 className="text-lg font-semibold text-cyan-950">{title}</h3>
      <p className="text-gray-600 font-semibold mb-1">{price}</p>
      {stock? <p className="text-green-600 font-semibold mb-1">Available</p>:(<p className="text-red-600 font-semibold mb-1">Not Available</p>)
      }
        
      
     <button className="text-center bg-amber-300 rounded py-1 px-3 cursor-pointer">Add To Cart</button>
          </div>
  )
}

export default ProductCard;
import ProductCard from "./ProductCard";

function ProductList({ search }) {
  const products = [
    {
      id: 1,
      title: "Laptop",
      price: 50000,
      category: "Electronics",
      inStock: true,
      image: "https://placehold.co/200x150/orange/white",
    },
    {
      id: 2,
      title: "T-Shirt",
      price: 500,
      category: "Clothing",
      inStock: false,
      image: "https://placehold.co/200x150/orange/white",
    },
    {
      id: 3,
      title: "Book",
      price: 300,
      category: "Books",
      inStock: true,
      image: "https://placehold.co/200x150/orange/white",
    },
    {
      id: 4,
      title: "Headphones",
      price: 1200,
      category: "Electronics",
      inStock: true,
      image: "https://placehold.co/200x150/orange/white",
    },
    {
      id: 5,
      title: "Shoes",
      price: 2200,
      category: "Clothing",
      inStock: false,
      image: "https://placehold.co/200x150/orange/white",
    },
    {
      id: 6,
      title: "Notebook",
      price: 150,
      category: "Books",
      inStock: true,
      image: "https://placehold.co/200x150/orange/white",
    },
  ];

  const filteredProduct=products.filter((product)=>{
    const searchMatch=product.category.toLowerCase().includes(search.toLowerCase());
    return searchMatch;
  })
//   return products.map((p) => {

  return (
 <div>
   
{
    filteredProduct.length==0?(<p>No Product found matching your search.</p>):(    <div className='h-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 m-auto  mx-xl-auto mt-4 p-md-5 items-center wrap-normal'>
{filteredProduct.map((p)=>( 
    <ProductCard key={p.id}
        image={p.image}
        title={p.title}
        price={p.price}
        stock={p.inStock}
      />))}
     
    </div>)
    }
    </div>
  )
// });
}

export default ProductList;

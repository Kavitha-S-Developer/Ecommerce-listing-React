import ProductCard from "./ProductCard";


function ProductList({filtered}) {
const products = [
{ id: 1, title: "Laptop", price: 50000, category: "Electronics", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 2, title: "T-Shirt", price: 500, category: "Clothing", inStock: false, image: "https://placehold.co/200x150/orange/white" },
{ id: 3, title: "Book", price: 300, category: "Books", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 4, title: "Headphones", price: 1200, category: "Electronics", inStock: true, image: "https://placehold.co/200x150/orange/white" },
{ id: 5, title: "Shoes", price: 2200, category: "Clothing", inStock: false, image: "https://placehold.co/200x150/orange/white" },
{ id: 6, title: "Notebook", price: 150, category: "Books", inStock: true, image: "https://placehold.co/200x150/orange/white" },
];
return (
products.map((p)=> 

 (  <div className="m-6 m-lg-auto my-md-5">
    <ProductCard image={p.image} title={p.title} price={p.price} stock={p.inStock}/>
    </div>
 )


 
 
))}


export default ProductList
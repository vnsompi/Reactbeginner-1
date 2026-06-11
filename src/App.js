// // export default App;
// import { Fragment } from "react/jsx-runtime";
// import { ProductList } from "./components/productList";
// import { ProductCard } from "./components/ProductCard";
// import "./App.css";
// import { ProductFilter } from "./components/ProductFilter";
// import { useState } from "react";

// const styles = {
//   List: {
//     display: 'flex',
//     gap: '16px',
//     marginBottom: '36px',
//   }
// }


// function App() {
//  const products = [
//   {
//     imageSrc: "/images/iphone.png",
//     title: "iPhone 15 Pro",
//     specification: [
//       "A17 Pro chip with 6-core GPU",
//       "3x or 5x Telephoto camera",
//       "Up to 29 hours video playback",
//     ],
//     stockCount:9,
//     price: 999,
//   },
//   {
//     imageSrc: "/images/electronic.png",
//     title: "AirPods Pro 2",
//     specification: [
//       "Noise Cancellation",
//       "Dust, sweat, and water resistant",
//       "Up to 6 hours of listening",
//     ],
//     stockCount:3,
//     price: 249,
//   },
//   {
//     imageSrc: "/images/apple.png", 
//     title: "Apple Watch 9",
//     specification: [
//       "45mm or 41mm case size",
//       "Always-On Retina display",
//       "Up to 18 hours normal use",
//     ],
//     stockCount:0,
//     price: 399,
//   },
// ];

// const[filters, setFilters] = useState({
//   price:{
//     min:0,
//     max:999,
//   },
//     other:'orther value',
// });




//   function handlePurchase(product) {
//     alert(`You clicked on ${product.title} which cost $${product.price}`);
//   }

//   function handleFilter(key, value) {
//     setFilters(prevFilters => ({...prevFilters, price:{...prevFilters.price, [key]: value}}));
//   }

//    return(
//     // c'est ici qu'om affiche les produits
//     <div className="App">
//       <ProductList>
       
//         {products.map(product => <ProductCard  key = {product.title} product={product} onPurchase={handlePurchase}/>)}
//       </ProductList>

//     <h2> Product Filtered by Price </h2>
//     <ProductFilter  filters={filters} onFilter={handleFilter} />
    
//       {products.filter(({price}) => price >= filters.price.min && price <= filters.price.max).map(({title, price}) =>(
//         < Fragment key={title}>
//         <hr style = {{ borderColor:' slategray'}}/>
//          <p>
//           {title} - cost ${price}
//           </p>
//             </Fragment>
//           ))}
//     </div>
//     );
//   export default App;



// export default App;
import { Fragment } from "react/jsx-runtime";
import { ProductList } from "./components/productList";
import { ProductCard } from "./components/ProductCard";
import "./App.css";
import { ProductFilter } from "./components/ProductFilter";
import { useState } from "react";
import { products as productData } from "./data/product";

const styles = {
  List: {
    display: 'flex',
    gap: '16px',
    marginBottom: '36px',
  }
}

function App() {
 
  const [products, setProducts] = useState(productData); 
  const [filters, setFilters] = useState({
    price: {
      min: 0,
      max: 999,
    },
    other: 'orther value',
  });

  const [favorites, setFavorites] = useState([]);


  function handlePurchase(productId, stockCount) {
    // alert(`You clicked on ${product.title} which cost $${product.price}`);
    setProducts(prevProducts => prevProducts.map(product =>
      product.id === productId ? { ...product, stockCount } : product
    ));
  }

  function handleFilter(key, value) {
    setFilters(prevFilters => ({
      ...prevFilters,
      price: { ...prevFilters.price, [key]: value }
    }));
  }
// implement the white list of favorite products
// or also called like list
  function onFavorite(productId) {
    if(favorites.includes(productId)){
      setFavorites(prevFavorites => prevFavorites.filter(id => id !== productId));
    }else{
      setFavorites(prevFavorites => [...prevFavorites, productId]);
      }
  }

  return (
    // c'est ici qu'on affiche les produits
    <div className="App">
      <ProductList>
        {products.map(product => (
          <ProductCard
            key={product.title}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onPurchase={handlePurchase}
            onFavorite={onFavorite}
          />
        ))}
      </ProductList>

      <h2> Product Filtered by Price </h2>
      <ProductFilter filters={filters} onFilter={handleFilter} />

      {products
        .filter(({ price }) => price >= filters.price.min && price <= filters.price.max)
        .map(({ title, price }) => (
          <Fragment key={title}>
            <hr style={{ borderColor: 'slategray' }} />
            <p>
              {title} - cost ${price}
            </p>
          </Fragment>
        ))}
    </div>
  );
}

export default App;

// this is the folder which going to contain all the product 
import {useState} from "react"

const styles = {
  Container:{
    
            width:'100%',
            border:"1px solid white",
            borderRadius:'8px', 
            padding:'16px',
            textAlign:'center',
  },
  List:{listStyle:'none',padding:0},
  NotAvailableStatus:{fontSize: '14px', color: 'lightsalmon'},
  AvailableStatus:{fontSize: '14px', color: 'lightgreen'},
}


export function  ProductCard({
   product,
   background= "slategray", 
   onPurchase, 
   onFavorite,
   isFavorite,
   ...restProps
  }) {

  // const [stockCount, setStockCount] = useState(product.stockCount)
  const [showmore,setshowmore] = useState(false)

  

  function handleClick(){
    onPurchase(product.id, product.stockCount - 1)
  }

  function handleTwoClick(){
    onPurchase(product.id, product.stockCount - 2)
    
  }

    // call a js function inside of jsx 
    function getProductTitle(){
        return product.title
    }

 

  return (
    <article 
    style={styles.Container}>
      <h1>{getProductTitle()}</h1>
      <img 
        src={product.imageSrc}
        alt={product.title}
        width={128} 
        height={128}

      />
      <button className={styles.Favorite} onClick={() => onFavorite(product.id)}>
        {isFavorite ? '❤️' : '🤍'}
      </button>
      
      {showmore && (
        <div>
          <p className=""> Specification:</p>
        </div>
      )}
       <button onClick={() => setshowmore(!showmore)}>
         {showmore ? 'Show Less' : 'Show More'}
       </button>
        <ul style= {styles.List}>


              {/* nous iterons dans toutes specialisation s  */}
        {/* {product.specification.map((spec, index) => (<li>{product.specification}</li>))} */}

        {/* ceci permet d'iterer sans pour autant dupliquer les items  */}
        {product.specification.map((spec, i) => (<li key={i}>{spec}</li>
))}

      </ul>
      <Status stockCount={product.stockCount} />
      {/* this line will display the buy button only if the product is in stock */}
      {product.stockCount > 0 && (
        <>
          <p>Price: ${product.price}</p>
        <button onClick={handleClick}>Buy (From ${product.price})</button>
        </>
        
      )}
      {product.stockCount > 1 && 
        <button onClick={handleTwoClick}>Buy 2</button>
      }
    </article>
  )
}
// a conditioned rendering
function Status({stockCount}){
 
  const notAvailableTemplate = (
    <p style={styles.NotAvailableStatus}>Not available</p>
  )
  const availableTemplate = (
    <p style={styles.AvailableStatus}> {stockCount} items available</p>
  )
  return  stockCount === 0 ? notAvailableTemplate : availableTemplate
}
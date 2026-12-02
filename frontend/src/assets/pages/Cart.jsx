import { useDispatch, useSelector } from "react-redux"
import { removerItem } from "../../redux/cartSlice";
function Cart() {
     let cartProducts = useSelector((state)=>{return state.cart})
     console.log(cartProducts);
     let dispatch = useDispatch()
     function handleDelete(proID){
        dispatch(removerItem(proID))
     }
  return (
    <>
    
        {cartProducts.length == 0 ? "cart is empty" : <div className="container">
        <div className="row">
          {cartProducts.map((v, i) => (
            <div className="col-lg-4" key={i} >
              <div className="card">
                <img src={v.image} height="200px" width="100%" alt=""  />
                <div className="card-body">
                  <span>name:{v.name}</span><br />
                  <span>price:{v.price}</span><br />
                  <button onClick={()=>handleDelete(v.id)}>remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>}
    
    </>
  )
}

export default Cart
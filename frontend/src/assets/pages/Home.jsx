import { useDispatch } from "react-redux"
import products from "../json/data"
import { addItem } from "../../redux/cartSlice"
import { useNavigate } from "react-router-dom"
function Home() {
  let navigate = useNavigate()

  let dispatch = useDispatch()

  function additemToCart(products){
    dispatch(addItem(products))
  }
  return (
    <>
    <button className="btn btn-primary" onClick={()=>navigate("/cart")}>cart</button>
     <div className="container">
        <div className="row">
          {products.map((v, i) => (
            <div className="col-lg-4" key={i} >
              <div className="card">
                <img src={v.image} height="200px" width="100%" alt=""  />
                <div className="card-body">
                  <span>name:{v.name}</span><br />
                  <span>price:{v.price}</span><br />
                  <button onClick={()=>additemToCart(v)}>cart</button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Home
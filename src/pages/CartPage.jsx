import { useContext } from "react"
import { CartContext } from '../context/CartContext'
import Swal from "sweetalert2"


export const CartPage = () => {

const {shoppingList, removeProduct, incrementQuantity, decrementQuantity } = useContext(CartContext)

const calculateTotal = () => {
  return shoppingList.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2)
}

const handlePurchase = () => {
  const productsPurchased = shoppingList.map(product => `${product.title} x (Cantidad: ${product.quantity})`).join('\n')
  Swal.fire({
    icon: 'success',
    title: 'Compra realizada con éxito',
    html: `<p>Productos comprados:</p><pre>${productsPurchased}</pre><p>Total: $${calculateTotal()}</p>`,
    confirmButtonText: 'Aceptar'
  })
}
  return (
    <>
    <div classname="table-responsive">
        <table className="table">
             <thead>
                <tr>
                   <th scope="col">Nombre</th>
                   <th scope="col">Precio</th>
                   <th scope="col">Cantidad</th>
                   <th scope="col">Eliminar</th>
               </tr>
             </thead>
             <tbody>

             {shoppingList.map(product => (
               <tr key={product.id}>
                   <th scope="row">{product.title}</th>
                   <td>{product.price}</td>
                   <td>
                     <div className="d-flex flex-nowrap align-items-center gap-1">
                         <button className="btn btn-outline-primary" onClick={() => decrementQuantity(product.id)}>-</button>
            
                         <button className="btn btn-primary">{product.quantity}</button>

                         <button className="btn btn-outline-primary" onClick={() => incrementQuantity(product.id)}>+</button>
                      </div>
                   </td>

                   <td>
                          <button className="btn btn-danger"
                          onClick={() => removeProduct(product.id)}> 
                          Eliminar
                          </button>
                   
                   </td>
                 </tr>
             ))}

                  <tr>
                     <th><b>TOTAL: </b></th>
                     <td></td>
                     <td></td>
                     <td>${calculateTotal()}</td>
                  </tr>
            </tbody>
          </table>
     </div>
     <div className="d-grid gap-2">
         <button className="btn btn-primary"
          type="button" onClick={handlePurchase}>Comprar</button>
     </div>

    </>
  )
}

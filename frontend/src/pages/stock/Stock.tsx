import "./Stock.css";


    type product = {
        id: number
        name: string
        price: number
        bags: number
        low: number
    }

    const products: product[] = [
        {id: 1, name: "Ghacem 32.5R", price: 98, bags: 420, low: 50},
        {id: 2, name: "Diamond 42.5R", price: 101, bags: 180, low: 50},
        {id: 3, name: "Dangote 42.5R", price: 104, bags: 35, low: 50}
    ]


function Stock(){
const lowCount = products.filter(product => product.bags <= product.low).length;
const bagsInStock = products.reduce((sum, product) => sum + product.bags, 0);
const stockValue = products.reduce((sum, product) => sum + product.bags * product.price, 0);
    

return(<div>
        <div className="page-header">
            <h1>Stock</h1>
            <button>Add Product</button>
        </div>
            <div className="stocks">
                 <div>
                    <strong>{bagsInStock}</strong>
                    <span>bags in stock</span>
                </div>
                <div>
                    <strong>GHS {stockValue.toLocaleString()}</strong>
                    <span>stock value</span>
                </div>
                <div>
                    <strong>{lowCount}</strong>
                    <span>products running low</span>
                </div>
            </div>
        <div className="table-box">
            <table >
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price per bag</th>
                        <th>Bags left</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>GHS{product.price}</td>
                                <td>{product.bags}</td>
                                <td>{product.bags > 50 ? "In Stock" : <button className="low-btn">Running low</button>}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
        
       </div>);
}
export default Stock;
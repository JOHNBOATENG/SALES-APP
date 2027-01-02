import "./Sales.css";
import {useState} from "react";


type Sale = {
        time: string
        product: string
        bags: number
        total: number
        payment: string
}

const prices: Record<string, number> = {
    "Ghacen 32.5R": 98,
    "Diamond 42.5R": 101,
    "Dangote 42.5R": 104
}

const paymentMethod: string[] = [
    "Cash",
    "Mobile money",
    "Credit(pay later)"
]




function Sales(){

    const [sales, setSales] = useState<Sale[]>([]);
    const [products, setProducts] = useState(Object.keys(prices)[0]);
    const [bags, setBags] = useState(0);
    const [payment, setPayment] = useState("Cash");


    const total = Number((prices[products] ?? 0) * bags);  

    function addForm(){
        
        const newSale: Sale = {
        time: new Date().toLocaleString(),
        product: products,
        bags: bags,   
        total: total,
        payment: payment
        }

        setSales(prev => [newSale, ...prev]);
        setBags(0);
        setPayment(paymentMethod[1]);


        }

         const sumTotal = sales.reduce((sum, sale) => {return sum + sale.total;}, 0)



    return(<div className="sales">
            <form onSubmit={addForm}>
                <h2>New sale</h2>
                
                <label>
                    Product
                    <select 
                    value={products}
                    onChange={(e) => setProducts(e.target.value)}>
                        {Object.keys(prices).map(name => 
                            <option key={name}>{name}</option>
                        )}
                    </select>
                </label>
                <label>
                    Number of bags
                    <input 
                    type="number"
                    value={bags}
                    onChange={(e) => setBags(Number(e.target.value))}
                    />
                </label>
                <label>
                    Payment
                    <select
                    value={payment}
                    onChange={e => setPayment(e.target.value)}
                    >
                         {paymentMethod.map(payment => 
                         <option key={payment}>{payment}</option>)}
                    </select>
                </label>
                <hr />
                <div className="total">
                    <h4>Total</h4>
                    <h1>{total}</h1>
                </div>
                <button type="submit">
                    Record sale
                </button>
            </form>
            <div className="sales-table">
                <h2>Today's sales</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Product</th>
                            <th>Bags</th>
                            <th>Total</th>
                            <th>Payment</th>
                        </tr>
                    </thead>
                    {sales.length === 0 ? <p className="no-sales"><i>No sales yet</i></p> : 
                    <tbody>
                        {sales.map(sale => 
                            <tr>
                            <td>{sale.time}</td>
                            <td>{sale.product}</td>
                            <td>{sale.bags}</td>
                            <td>{sale.total}</td>
                            <td>{sale.payment}</td>
                            </tr>
                        )}
                            <tr className="sumTotal">
                                <td>Total</td>
                                <td></td>
                                <td></td>
                                <td>{sumTotal}</td>
                            </tr>
                    </tbody>}
                </table>
            </div>
            </div>);
}
export default Sales;
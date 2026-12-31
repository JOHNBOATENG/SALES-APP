import "./Sales.css";


function Sales(){



    return(<div className="sales">
            <form>
                <h2>New sale</h2>
                
                <label>
                    Product
                    <select>
                        <option>Ghacem32.5R</option>
                        <option>Diamond42.5R</option>
                        <option>Dangote42.5R</option>
                    </select>
                </label>
                <label>
                    Number of bags
                    <input />
                </label>
                <label>
                    Payment
                    <select>
                        <option>Cash</option>
                        <option>Mobile money</option>
                        <option>Credit(pay later)</option>
                    </select>
                </label>
                <hr />
                <div className="total">
                    <h4>Total</h4>
                    <h1>GHS 3,920</h1>
                </div>
                <button>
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
                    <tbody>

                    </tbody>
                </table>
            </div>
            </div>);
}
export default Sales;
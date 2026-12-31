import {useState} from 'react';
import "./Sidebar.css";

function Sidebar(){

    const [open, setOpen] = useState(false);


    
    return(<div>
            <div>
                <button onClick={() => setOpen(true)}>☰</button>
                {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
                    <aside className={open ? "open sidebar" : "sidebar"}>
                        <h2 className="nav-header">JOSEBECK ENTERPRISE</h2>
                        <nav>
                            <a href="#" onClick={() => setOpen(false)}>Dashboard</a>
                            <a href="#" onClick={() => setOpen(false)}>Stock</a>
                            <a href="#" onClick={() => setOpen(false)}>Sales</a>
                            <a href="#" onClick={() => setOpen(false)}>Customers</a>
                        </nav>
                    </aside>            
            </div>  
           </div>);
}
export default Sidebar;
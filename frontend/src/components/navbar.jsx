import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 

const Navbar = () => {
    //Get cart info
    const { getTotalItems } = useCart();
    const cartItemsCount = getTotalItems();

    return (
        <nav style={{
            position: 'fixed',       
            top: 0,                   
            left: 0,                  
            width: '100%',           
            padding: '10px 30px',
            backgroundColor: '#333',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000             // Stay above other content
        }}>

            <Link to="/" style={{ color: 'white', textDecoration: 'none',fontSize: '24px',fontWeight: 'bold'}}>
                🛒 GoGadget
            </Link>

            <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
                    Home
                </Link>
                <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>
                    Products
                </Link>
                <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>
                    Profile
                </Link>
                
                <Link to="/cart" style={{ color: 'white', textDecoration: 'none',position: 'relative',fontSize: '24px'}}>
                    🛒
                    {cartItemsCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-12px',
                            backgroundColor: '#e10909',
                            color: 'white',
                            borderRadius: '50%',
                            width: '20px',
                            height: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: 'bold'
                        }}>
                            {cartItemsCount}
                        </span>
                    )}
                </Link>

            
                <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>
                    Register
                </Link>

                <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
                    Login
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
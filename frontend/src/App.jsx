import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // === Auth State (ලොගින් වීම සඳහා අලුතින් එකතු කළ කොටස) ===
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // === Customer State ===
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [editingId, setEditingId] = useState(null);

  // === Order State ===
  const [orders, setOrders] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [editingOrderId, setEditingOrderId] = useState(null);

  // === Inventory State ===
  const [inventory, setInventory] = useState([]);
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('');
  const [itemUnit, setItemUnit] = useState('');
  const [editingInventoryId, setEditingInventoryId] = useState(null);

  // === Invoice State ===
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  // --- Fetch Data ---
  const fetchCustomers = () => axios.get('http://localhost:8081/api/customers').then(res => setCustomers(res.data)).catch(err => console.error(err));
  const fetchOrders = () => axios.get('http://localhost:8081/api/orders').then(res => setOrders(res.data)).catch(err => console.error(err));
  const fetchInventory = () => axios.get('http://localhost:8081/api/inventory').then(res => setInventory(res.data)).catch(err => console.error(err));

  useEffect(() => {
    if (isLoggedIn) {
      fetchCustomers();
      fetchOrders();
      fetchInventory();
    }
  }, [isLoggedIn]);

  // ================= LOGIN FUNCTIONS =================
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginUser === 'admin' && loginPass === 'asha123') {
      setIsLoggedIn(true);
    } else {
      alert("Username හෝ Password වැරදියි!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginUser('');
    setLoginPass('');
  };

  // ================= DASHBOARD SUMMARY CALCULATIONS =================
  const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
  const pendingOrdersCount = orders.filter(o => o.status !== 'Completed').length;
  const lowStockCount = inventory.filter(i => i.quantity <= 5).length;
  const totalCustomers = customers.length;

  // ================= CUSTOMER FUNCTIONS =================
  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    const customerData = { name, phone, address };
    if (editingId) {
      axios.put(`http://localhost:8081/api/customers/${editingId}`, customerData).then(() => { clearCustomerForm(); fetchCustomers(); });
    } else {
      axios.post('http://localhost:8081/api/customers', customerData).then(() => { clearCustomerForm(); fetchCustomers(); });
    }
  };
  const handleEditCustomer = (customer) => { setEditingId(customer.id); setName(customer.name); setPhone(customer.phone); setAddress(customer.address); };
  const handleDeleteCustomer = (id) => { if (window.confirm("මකා දැමිය යුතුද?")) axios.delete(`http://localhost:8081/api/customers/${id}`).then(() => { fetchCustomers(); fetchOrders(); }); };
  const clearCustomerForm = () => { setEditingId(null); setName(''); setPhone(''); setAddress(''); };

  // ================= ORDER FUNCTIONS =================
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!editingOrderId && !selectedCustomerId) return alert("පාරිභෝගිකයෙකු තෝරන්න!");
    const currentStatus = editingOrderId ? orders.find(o => o.id === editingOrderId).status : "Pending";
    const orderData = { description, quantity: parseInt(quantity), totalAmount: parseFloat(totalAmount), status: currentStatus };
    if (editingOrderId) {
      axios.put(`http://localhost:8081/api/orders/${editingOrderId}`, orderData).then(() => { clearOrderForm(); fetchOrders(); });
    } else {
      axios.post(`http://localhost:8081/api/orders/customer/${selectedCustomerId}`, orderData).then(() => { clearOrderForm(); fetchOrders(); fetchCustomers(); });
    }
  };
  const handleEditOrder = (order) => {
    setEditingOrderId(order.id); setDescription(order.description); setQuantity(order.quantity); setTotalAmount(order.totalAmount);
    const customer = customers.find(c => c.printOrders && c.printOrders.some(o => o.id === order.id));
    if (customer) setSelectedCustomerId(customer.id);
  };
  const handleDeleteOrder = (id) => { if (window.confirm("මකා දැමිය යුතුද?")) axios.delete(`http://localhost:8081/api/orders/${id}`).then(() => { fetchOrders(); fetchCustomers(); }); };
  const toggleOrderStatus = (order) => {
    const updatedOrder = { ...order, status: order.status === "Completed" ? "Pending" : "Completed" };
    axios.put(`http://localhost:8081/api/orders/${order.id}`, updatedOrder).then(() => fetchOrders());
  };
  const clearOrderForm = () => { setEditingOrderId(null); setDescription(''); setQuantity(''); setTotalAmount(''); setSelectedCustomerId(''); };
  const getCustomerForOrder = (orderId) => customers.find(c => c.printOrders && c.printOrders.some(o => o.id === orderId));

  // ================= INVENTORY FUNCTIONS =================
  const handleInventorySubmit = (e) => {
    e.preventDefault();
    const inventoryData = { itemName, quantity: parseInt(itemQuantity), unit: itemUnit };
    if (editingInventoryId) {
      axios.put(`http://localhost:8081/api/inventory/${editingInventoryId}`, inventoryData).then(() => { clearInventoryForm(); fetchInventory(); });
    } else {
      axios.post('http://localhost:8081/api/inventory', inventoryData).then(() => { clearInventoryForm(); fetchInventory(); });
    }
  };
  const handleEditInventory = (item) => { setEditingInventoryId(item.id); setItemName(item.itemName); setItemQuantity(item.quantity); setItemUnit(item.unit); };
  const handleDeleteInventory = (id) => { if (window.confirm("මකා දැමිය යුතුද?")) axios.delete(`http://localhost:8081/api/inventory/${id}`).then(() => fetchInventory()); };
  const clearInventoryForm = () => { setEditingInventoryId(null); setItemName(''); setItemQuantity(''); setItemUnit(''); };


  // =========================================================================
  // ================= 1. LOGIN VIEW =========================================
  // =========================================================================
  if (!isLoggedIn) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#2c3e50', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', width: '350px', textAlign: 'center' }}>
          <h1 style={{ color: '#2980b9', marginBottom: '10px' }}>Asha Printers</h1>
          <p style={{ color: '#7f8c8d', marginBottom: '30px' }}>System Login</p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="text" placeholder="Username" required style={inputStyle}
              value={loginUser} onChange={(e) => setLoginUser(e.target.value)} 
            />
            <input 
              type="password" placeholder="Password" required style={inputStyle}
              value={loginPass} onChange={(e) => setLoginPass(e.target.value)} 
            />
            <button type="submit" style={{ ...btnStyle, backgroundColor: '#2980b9', marginTop: '10px' }}>
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ================= 2. INVOICE VIEW =======================================
  // =========================================================================
  if (invoiceOrder) {
    const customer = getCustomerForOrder(invoiceOrder.id) || { name: 'නොදනී', phone: '-', address: '-' };
    const today = new Date().toLocaleDateString();

    return (
      <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', minHeight: '100vh' }}>
        <style>
          {` @media print { .no-print { display: none !important; } body { background-color: white; } } `}
        </style>
        <div className="no-print" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button onClick={() => window.print()} style={{ padding: '10px 20px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>🖨️ Print Invoice</button>
          <button onClick={() => setInvoiceOrder(null)} style={{ padding: '10px 20px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>🔙 Back</button>
        </div>
        <div style={{ borderBottom: '2px solid #2c3e50', paddingBottom: '20px', marginBottom: '30px', textAlign: 'center' }}>
          <h1 style={{ margin: '0', color: '#2c3e50', fontSize: '36px', textTransform: 'uppercase' }}>Asha Printers</h1>
          <p style={{ margin: '5px 0 0 0', color: '#7f8c8d' }}>Kandy Road, Mawathagama</p>
          <p style={{ margin: '5px 0 0 0', color: '#7f8c8d' }}>Tel: 077 123 4567 | Email: info@ashaprinters.com</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <h3 style={{ color: '#2980b9', margin: '0 0 10px 0' }}>Bill To:</h3>
            <strong>{customer.name}</strong><br />{customer.address}<br />Phone: {customer.phone}
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ margin: '0', color: '#34495e' }}>INVOICE</h2>
            <p><strong>Invoice No:</strong> #INV-{invoiceOrder.id}</p>
            <p><strong>Date:</strong> {today}</p>
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '30px' }}>
          <thead>
            <tr style={{ backgroundColor: '#34495e', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #ddd' }}>Description</th>
              <th style={{ padding: '12px', textAlign: 'center', border: '1px solid #ddd' }}>Quantity</th>
              <th style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>Total Amount (Rs.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #ddd' }}>{invoiceOrder.description}</td>
              <td style={{ padding: '12px', textAlign: 'center', border: '1px solid #ddd' }}>{invoiceOrder.quantity}</td>
              <td style={{ padding: '12px', textAlign: 'right', border: '1px solid #ddd' }}>{invoiceOrder.totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
            </tr>
          </tbody>
        </table>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '300px', backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '5px', border: '1px solid #ddd' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold' }}>
              <span>Grand Total:</span><span>Rs. {invoiceOrder.totalAmount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
          </div>
        </div>
        <div style={{ marginTop: '50px', textAlign: 'center', color: '#7f8c8d', borderTop: '1px solid #ddd', paddingTop: '20px' }}>
          <p>Thank you for your business!</p>
          <p style={{ fontSize: '12px' }}>System Developed by Anjana Dilshan</p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ================= 3. MAIN DASHBOARD VIEW ================================
  // =========================================================================
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#ecf0f1', minHeight: '100vh' }}>
      
      {/* Header & Logout */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#2c3e50', margin: '0' }}>Asha Printers - System Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#c0392b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          🚪 Logout
        </button>
      </div>
      
      {/* SUMMARY CARDS */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '30px' }}>
        <div style={{ ...summaryCardStyle, backgroundColor: '#27ae60' }}>
          <div style={{ fontSize: '30px' }}>💰</div><h3 style={{ margin: '10px 0 5px 0' }}>මුළු ආදායම</h3><h2 style={{ margin: '0' }}>රු. {totalRevenue.toLocaleString()}</h2>
        </div>
        <div style={{ ...summaryCardStyle, backgroundColor: '#f39c12' }}>
          <div style={{ fontSize: '30px' }}>⏳</div><h3 style={{ margin: '10px 0 5px 0' }}>පොරොත්තු ඇණවුම්</h3><h2 style={{ margin: '0' }}>{pendingOrdersCount}</h2>
        </div>
        <div style={{ ...summaryCardStyle, backgroundColor: '#e74c3c' }}>
          <div style={{ fontSize: '30px' }}>⚠️</div><h3 style={{ margin: '10px 0 5px 0' }}>තොග අඩු භාණ්ඩ</h3><h2 style={{ margin: '0' }}>{lowStockCount}</h2>
        </div>
        <div style={{ ...summaryCardStyle, backgroundColor: '#2980b9' }}>
          <div style={{ fontSize: '30px' }}>👥</div><h3 style={{ margin: '10px 0 5px 0' }}>මුළු පාරිභෝගිකයින්</h3><h2 style={{ margin: '0' }}>{totalCustomers}</h2>
        </div>
      </div>

      {/* COLUMNS */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        {/* CUSTOMER SECTION */}
        <div style={{ flex: '1 1 350px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#2980b9', borderBottom: '2px solid #2980b9', paddingBottom: '10px' }}>👥 පාරිභෝගිකයින්</h2>
          <form onSubmit={handleCustomerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <input type="text" placeholder="නම (Name)" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} />
            <input type="text" placeholder="දුරකථන අංකය (Phone)" value={phone} onChange={(e) => setPhone(e.target.value)} required style={inputStyle} />
            <input type="text" placeholder="ලිපිනය (Address)" value={address} onChange={(e) => setAddress(e.target.value)} required style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...btnStyle, backgroundColor: editingId ? '#f39c12' : '#27ae60' }}>{editingId ? "Update" : "Save"}</button>
              {editingId && <button type="button" onClick={clearCustomerForm} style={{ ...btnStyle, backgroundColor: '#95a5a6' }}>Cancel</button>}
            </div>
          </form>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {customers.map(customer => (
              <li key={customer.id} style={{ backgroundColor: '#f8f9fa', margin: '10px 0', padding: '10px', borderRadius: '5px', borderLeft: '4px solid #3498db' }}>
                <strong>{customer.name}</strong> <br/><small>📞 {customer.phone} | 🏠 {customer.address}</small>
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => handleEditCustomer(customer)} style={{ ...actionBtnStyle, backgroundColor: '#3498db' }}>Edit</button>
                  <button onClick={() => handleDeleteCustomer(customer.id)} style={{ ...actionBtnStyle, backgroundColor: '#e74c3c' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ORDER SECTION */}
        <div style={{ flex: '1 1 400px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#8e44ad', borderBottom: '2px solid #8e44ad', paddingBottom: '10px' }}>🖨️ ඇණවුම්</h2>
          <form onSubmit={handleOrderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <select value={selectedCustomerId} onChange={(e) => setSelectedCustomerId(e.target.value)} required style={inputStyle} disabled={editingOrderId !== null}>
              <option value="">-- පාරිභෝගිකයෙකු තෝරන්න --</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input type="text" placeholder="විස්තරය (උදා: Business Cards)" value={description} onChange={(e) => setDescription(e.target.value)} required style={inputStyle} />
            <input type="number" placeholder="ප්‍රමාණය (Quantity)" value={quantity} onChange={(e) => setQuantity(e.target.value)} required style={inputStyle} />
            <input type="number" step="0.01" placeholder="මුළු මුදල Rs." value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} required style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...btnStyle, backgroundColor: editingOrderId ? '#f39c12' : '#8e44ad' }}>{editingOrderId ? "Update" : "Add Order"}</button>
              {editingOrderId && <button type="button" onClick={clearOrderForm} style={{ ...btnStyle, backgroundColor: '#95a5a6' }}>Cancel</button>}
            </div>
          </form>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {orders.map(order => (
              <li key={order.id} style={{ backgroundColor: '#f8f9fa', margin: '10px 0', padding: '15px', borderRadius: '5px', borderLeft: order.status === 'Completed' ? '6px solid #27ae60' : '6px solid #f39c12', position: 'relative' }}>
                <span style={{ position: 'absolute', top: '10px', right: '10px', padding: '3px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', color: 'white', backgroundColor: order.status === 'Completed' ? '#27ae60' : '#f39c12' }}>{order.status || 'Pending'}</span>
                <strong style={{ color: '#2c3e50' }}>{order.description}</strong> (Qty: {order.quantity})<br/>
                <span style={{ color: '#e67e22', fontWeight: 'bold' }}>රු. {order.totalAmount}</span><br/>
                <small style={{ color: '#7f8c8d' }}>පාරිභෝගිකයා: {getCustomerForOrder(order.id)?.name || 'නොදනී'}</small>
                <div style={{ marginTop: '12px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  <button onClick={() => toggleOrderStatus(order)} style={{ ...actionBtnStyle, backgroundColor: order.status === 'Completed' ? '#f39c12' : '#27ae60' }}>{order.status === 'Completed' ? "Mark Pending" : "Mark Completed"}</button>
                  <button onClick={() => setInvoiceOrder(order)} style={{ ...actionBtnStyle, backgroundColor: '#9b59b6' }}>🖨️ Print Bill</button>
                  <button onClick={() => handleEditOrder(order)} style={{ ...actionBtnStyle, backgroundColor: '#3498db' }}>Edit</button>
                  <button onClick={() => handleDeleteOrder(order.id)} style={{ ...actionBtnStyle, backgroundColor: '#e74c3c' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* INVENTORY SECTION */}
        <div style={{ flex: '1 1 350px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#16a085', borderBottom: '2px solid #16a085', paddingBottom: '10px' }}>📦 තොග පාලනය</h2>
          <form onSubmit={handleInventorySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <input type="text" placeholder="භාණ්ඩයේ නම (උදා: A4 Paper)" value={itemName} onChange={(e) => setItemName(e.target.value)} required style={inputStyle} />
            <input type="number" placeholder="ප්‍රමාණය (Quantity)" value={itemQuantity} onChange={(e) => setItemQuantity(e.target.value)} required style={inputStyle} />
            <input type="text" placeholder="ඒකකය (උදා: Reams, Bottles)" value={itemUnit} onChange={(e) => setItemUnit(e.target.value)} required style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...btnStyle, backgroundColor: editingInventoryId ? '#f39c12' : '#16a085' }}>{editingInventoryId ? "Update" : "Add Item"}</button>
              {editingInventoryId && <button type="button" onClick={clearInventoryForm} style={{ ...btnStyle, backgroundColor: '#95a5a6' }}>Cancel</button>}
            </div>
          </form>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {inventory.map(item => (
              <li key={item.id} style={{ backgroundColor: '#f8f9fa', margin: '10px 0', padding: '15px', borderRadius: '5px', borderLeft: '4px solid #1abc9c' }}>
                <strong style={{ color: '#2c3e50', fontSize: '18px' }}>{item.itemName}</strong><br/>
                <span style={{ color: item.quantity <= 5 ? '#e74c3c' : '#16a085', fontWeight: 'bold', fontSize: '16px' }}>
                  {item.quantity} {item.unit}
                </span> 
                {item.quantity <= 5 && <span style={{ color: '#e74c3c', marginLeft: '10px', fontSize: '12px' }}>⚠️ තොග අඩුයි!</span>}
                <div style={{ marginTop: '12px', display: 'flex', gap: '5px' }}>
                  <button onClick={() => handleEditInventory(item)} style={{ ...actionBtnStyle, backgroundColor: '#3498db' }}>Edit</button>
                  <button onClick={() => handleDeleteInventory(item.id)} style={{ ...actionBtnStyle, backgroundColor: '#e74c3c' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// === STYLES ===
const summaryCardStyle = { flex: '1 1 200px', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' };
const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '15px' };
const btnStyle = { padding: '12px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', flex: 1 };
const actionBtnStyle = { padding: '6px 10px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' };

export default App;
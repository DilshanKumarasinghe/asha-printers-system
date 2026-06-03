import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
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

  // --- Fetch Data ---
  const fetchCustomers = () => {
    axios.get('http://localhost:8081/api/customers')
      .then(response => setCustomers(response.data))
      .catch(error => console.error(error));
  };

  const fetchOrders = () => {
    axios.get('http://localhost:8081/api/orders')
      .then(response => setOrders(response.data))
      .catch(error => console.error(error));
  };

  useEffect(() => {
    fetchCustomers();
    fetchOrders();
  }, []);

  // ================= CUSTOMER FUNCTIONS =================
  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    const customerData = { name, phone, address };
    if (editingId) {
      axios.put(`http://localhost:8081/api/customers/${editingId}`, customerData)
        .then(() => { alert('Updated!'); clearCustomerForm(); fetchCustomers(); })
        .catch(error => console.error(error));
    } else {
      axios.post('http://localhost:8081/api/customers', customerData)
        .then(() => { alert('Saved!'); clearCustomerForm(); fetchCustomers(); })
        .catch(error => console.error(error));
    }
  };

  const handleEditCustomer = (customer) => {
    setEditingId(customer.id); setName(customer.name); setPhone(customer.phone); setAddress(customer.address);
  };

  const handleDeleteCustomer = (id) => {
    if (window.confirm("මෙම පාරිභෝගිකයාව මකා දැමිය යුතුද?")) {
      axios.delete(`http://localhost:8081/api/customers/${id}`)
        .then(() => { fetchCustomers(); fetchOrders(); })
        .catch(error => console.error(error));
    }
  };

  const clearCustomerForm = () => {
    setEditingId(null); setName(''); setPhone(''); setAddress('');
  };

  // ================= ORDER FUNCTIONS =================
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!editingOrderId && !selectedCustomerId) {
      alert("කරුණාකර පාරිභෝගිකයෙකු තෝරන්න!");
      return;
    }
    
    // දැනට තියෙන Status එක ගන්නවා (අලුත් නම් Pending)
    const currentStatus = editingOrderId ? orders.find(o => o.id === editingOrderId).status : "Pending";

    const orderData = { 
      description, 
      quantity: parseInt(quantity), 
      totalAmount: parseFloat(totalAmount),
      status: currentStatus
    };

    if (editingOrderId) {
      // Edit කරනවා නම් (PUT)
      axios.put(`http://localhost:8081/api/orders/${editingOrderId}`, orderData)
        .then(() => {
          alert('ඇණවුම යාවත්කාලීන කළා!');
          clearOrderForm(); fetchOrders();
        })
        .catch(error => console.error(error));
    } else {
      // අලුතින් දානවා නම් (POST)
      axios.post(`http://localhost:8081/api/orders/customer/${selectedCustomerId}`, orderData)
        .then(() => {
          alert('ඇණවුම සාර්ථකව එකතු කළා!');
          clearOrderForm(); fetchOrders(); fetchCustomers();
        })
        .catch(error => console.error(error));
    }
  };

  const handleEditOrder = (order) => {
    setEditingOrderId(order.id);
    setDescription(order.description);
    setQuantity(order.quantity);
    setTotalAmount(order.totalAmount);
    // Edit කරද්දි customerID එක select box එකේ පෙන්නන්න
    const customer = customers.find(c => c.printOrders && c.printOrders.some(o => o.id === order.id));
    if (customer) setSelectedCustomerId(customer.id);
  };

  const handleDeleteOrder = (id) => {
    if (window.confirm("මෙම ඇණවුම මකා දැමිය යුතුද?")) {
      axios.delete(`http://localhost:8081/api/orders/${id}`)
        .then(() => { fetchOrders(); fetchCustomers(); })
        .catch(error => console.error(error));
    }
  };

  // Status එක Pending/Completed අතර මාරු කරන විශේෂ Function එක
  const toggleOrderStatus = (order) => {
    const newStatus = order.status === "Completed" ? "Pending" : "Completed";
    const updatedOrder = { ...order, status: newStatus };

    axios.put(`http://localhost:8081/api/orders/${order.id}`, updatedOrder)
      .then(() => fetchOrders())
      .catch(error => console.error("Status Update Failed", error));
  };

  const clearOrderForm = () => {
    setEditingOrderId(null); setDescription(''); setQuantity(''); setTotalAmount(''); setSelectedCustomerId('');
  };

  const getCustomerNameForOrder = (orderId) => {
    const customer = customers.find(c => c.printOrders && c.printOrders.some(o => o.id === orderId));
    return customer ? customer.name : 'නොදනී';
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#ecf0f1', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50', margin: '0 0 20px 0' }}>Asha Printers - System Dashboard</h1>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* === CUSTOMER SECTION === */}
        <div style={{ flex: '1 1 400px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#2980b9', borderBottom: '2px solid #2980b9', paddingBottom: '10px' }}>👥 පාරිභෝගිකයින්</h2>
          
          <form onSubmit={handleCustomerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <input type="text" placeholder="නම (Name)" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} />
            <input type="text" placeholder="දුරකථන අංකය (Phone)" value={phone} onChange={(e) => setPhone(e.target.value)} required style={inputStyle} />
            <input type="text" placeholder="ලිපිනය (Address)" value={address} onChange={(e) => setAddress(e.target.value)} required style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...btnStyle, backgroundColor: editingId ? '#f39c12' : '#27ae60' }}>
                {editingId ? "Update Customer" : "Save Customer"}
              </button>
              {editingId && <button type="button" onClick={clearCustomerForm} style={{ ...btnStyle, backgroundColor: '#95a5a6' }}>Cancel</button>}
            </div>
          </form>

          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {customers.map(customer => (
              <li key={customer.id} style={{ backgroundColor: '#f8f9fa', margin: '10px 0', padding: '10px', borderRadius: '5px', borderLeft: '4px solid #3498db' }}>
                <strong>{customer.name}</strong> <br/>
                <small>📞 {customer.phone} | 🏠 {customer.address}</small>
                <div style={{ marginTop: '10px' }}>
                  <button onClick={() => handleEditCustomer(customer)} style={{ ...actionBtnStyle, backgroundColor: '#3498db' }}>Edit</button>
                  <button onClick={() => handleDeleteCustomer(customer.id)} style={{ ...actionBtnStyle, backgroundColor: '#e74c3c' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* === ORDER SECTION === */}
        <div style={{ flex: '1 1 400px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#8e44ad', borderBottom: '2px solid #8e44ad', paddingBottom: '10px' }}>🖨️ ඇණවුම් (Print Orders)</h2>
          
          <form onSubmit={handleOrderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <select value={selectedCustomerId} onChange={(e) => setSelectedCustomerId(e.target.value)} required style={inputStyle} disabled={editingOrderId !== null}>
              <option value="">-- පාරිභෝගිකයෙකු තෝරන්න --</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
              ))}
            </select>
            <input type="text" placeholder="විස්තරය (උදා: Business Cards)" value={description} onChange={(e) => setDescription(e.target.value)} required style={inputStyle} />
            <input type="number" placeholder="ප්‍රමාණය (Quantity)" value={quantity} onChange={(e) => setQuantity(e.target.value)} required style={inputStyle} />
            <input type="number" step="0.01" placeholder="මුළු මුදල (Total Amount) Rs." value={totalAmount} onChange={(e) => setTotalAmount(e.target.value)} required style={inputStyle} />
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ ...btnStyle, backgroundColor: editingOrderId ? '#f39c12' : '#8e44ad' }}>
                {editingOrderId ? "Update Order" : "Add Order"}
              </button>
              {editingOrderId && <button type="button" onClick={clearOrderForm} style={{ ...btnStyle, backgroundColor: '#95a5a6' }}>Cancel</button>}
            </div>
          </form>

          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {orders.map(order => (
              <li key={order.id} style={{ backgroundColor: '#f8f9fa', margin: '10px 0', padding: '15px', borderRadius: '5px', borderLeft: order.status === 'Completed' ? '6px solid #27ae60' : '6px solid #f39c12', position: 'relative' }}>
                
                {/* Status Badge */}
                <span style={{ position: 'absolute', top: '10px', right: '10px', padding: '3px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', color: 'white', backgroundColor: order.status === 'Completed' ? '#27ae60' : '#f39c12' }}>
                  {order.status || 'Pending'}
                </span>

                <strong style={{ color: '#2c3e50', fontSize: '16px' }}>{order.description}</strong> (Qty: {order.quantity})<br/>
                <span style={{ color: '#e67e22', fontWeight: 'bold' }}>රු. {order.totalAmount}</span><br/>
                <small style={{ color: '#7f8c8d' }}>පාරිභෝගිකයා: {getCustomerNameForOrder(order.id)}</small>
                
                <div style={{ marginTop: '12px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {/* Status Toggle Button */}
                  <button onClick={() => toggleOrderStatus(order)} style={{ ...actionBtnStyle, backgroundColor: order.status === 'Completed' ? '#f39c12' : '#27ae60' }}>
                    {order.status === 'Completed' ? "Mark as Pending" : "Mark as Completed"}
                  </button>
                  <button onClick={() => handleEditOrder(order)} style={{ ...actionBtnStyle, backgroundColor: '#3498db' }}>Edit</button>
                  <button onClick={() => handleDeleteOrder(order.id)} style={{ ...actionBtnStyle, backgroundColor: '#e74c3c' }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}

const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '15px' };
const btnStyle = { padding: '12px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', flex: 1 };
const actionBtnStyle = { padding: '6px 10px', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' };

export default App;
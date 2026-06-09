import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

/* ═══════════════════════════════════════════════════════════════
   SVG ICON COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

const DashboardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
);
const CustomerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
const OrderIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
);
const InventoryIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
);
const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
);
const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
);
const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"/></svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
);
const PrinterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
);
const SearchIcon = () => (
  <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
);
const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);


function App() {
  // === Shell State ===
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  // === Customers State ===
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');

  // === Orders State ===
  const [orders, setOrders] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  // === Inventory State ===
  const [inventory, setInventory] = useState([]);
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('');
  const [itemUnit, setItemUnit] = useState('');
  const [editingInventoryId, setEditingInventoryId] = useState(null);
  const [isInventoryModalOpen, setIsInventoryModalOpen] = useState(false);
  const [inventorySearchQuery, setInventorySearchQuery] = useState('');

  // === Invoice State ===
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  // --- API ---
  const fetchCustomers = () => axios.get('http://localhost:8081/api/customers').then(r => setCustomers(r.data)).catch(console.error);
  const fetchOrders = () => axios.get('http://localhost:8081/api/orders').then(r => setOrders(r.data)).catch(console.error);
  const fetchInventory = () => axios.get('http://localhost:8081/api/inventory').then(r => setInventory(r.data)).catch(console.error);

  useEffect(() => {
    if (isLoggedIn) { fetchCustomers(); fetchOrders(); fetchInventory(); }
  }, [isLoggedIn]);

  // === Login ===
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginUser === 'admin' && loginPass === 'asha123') {
      setIsLoggedIn(true);
    } else {
      alert("Username හෝ Password වැරදියි!");
    }
  };
  const handleLogout = () => { setIsLoggedIn(false); setLoginUser(''); setLoginPass(''); };

  // === Dashboard Helpers ===
  const totalRevenue = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const pendingCount = orders.filter(o => o.status !== 'Completed').length;
  const completedCount = orders.filter(o => o.status === 'Completed').length;
  const lowStockCount = inventory.filter(i => i.quantity <= 5).length;

  // === Customer CRUD ===
  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    const data = { name, phone, address };
    const req = editingId
      ? axios.put(`http://localhost:8081/api/customers/${editingId}`, data)
      : axios.post('http://localhost:8081/api/customers', data);
    req.then(() => { clearCustomerForm(); fetchCustomers(); setIsCustomerModalOpen(false); });
  };
  const handleEditCustomer = (c) => { setEditingId(c.id); setName(c.name); setPhone(c.phone); setAddress(c.address); setIsCustomerModalOpen(true); };
  const handleDeleteCustomer = (id) => { if (window.confirm("මෙම පාරිභෝගිකයා මකා දැමීමට ඔබට විශ්වාසද?")) axios.delete(`http://localhost:8081/api/customers/${id}`).then(() => { fetchCustomers(); fetchOrders(); }); };
  const clearCustomerForm = () => { setEditingId(null); setName(''); setPhone(''); setAddress(''); };

  // === Order CRUD ===
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!editingOrderId && !selectedCustomerId) return alert("කරුණාකර පාරිභෝගිකයෙකු තෝරන්න!");
    const status = editingOrderId ? orders.find(o => o.id === editingOrderId).status : "Pending";
    const data = { description, quantity: parseInt(quantity), totalAmount: parseFloat(totalAmount), status };
    const req = editingOrderId
      ? axios.put(`http://localhost:8081/api/orders/${editingOrderId}`, data)
      : axios.post(`http://localhost:8081/api/orders/customer/${selectedCustomerId}`, data);
    req.then(() => { clearOrderForm(); fetchOrders(); fetchCustomers(); setIsOrderModalOpen(false); });
  };
  const handleEditOrder = (o) => {
    setEditingOrderId(o.id); setDescription(o.description); setQuantity(o.quantity); setTotalAmount(o.totalAmount);
    const c = customers.find(c => c.printOrders?.some(po => po.id === o.id));
    if (c) setSelectedCustomerId(c.id);
    setIsOrderModalOpen(true);
  };
  const handleDeleteOrder = (id) => { if (window.confirm("මෙම ඇණවුම මකා දැමීමට ඔබට විශ්වාසද?")) axios.delete(`http://localhost:8081/api/orders/${id}`).then(() => { fetchOrders(); fetchCustomers(); }); };
  const toggleOrderStatus = (order) => {
    const updated = { ...order, status: order.status === "Completed" ? "Pending" : "Completed" };
    axios.put(`http://localhost:8081/api/orders/${order.id}`, updated).then(() => fetchOrders());
  };
  const clearOrderForm = () => { setEditingOrderId(null); setDescription(''); setQuantity(''); setTotalAmount(''); setSelectedCustomerId(''); };
  const getCustomerForOrder = (id) => customers.find(c => c.printOrders?.some(o => o.id === id));

  // === Inventory CRUD ===
  const handleInventorySubmit = (e) => {
    e.preventDefault();
    const data = { itemName, quantity: parseInt(itemQuantity), unit: itemUnit };
    const req = editingInventoryId
      ? axios.put(`http://localhost:8081/api/inventory/${editingInventoryId}`, data)
      : axios.post('http://localhost:8081/api/inventory', data);
    req.then(() => { clearInventoryForm(); fetchInventory(); setIsInventoryModalOpen(false); });
  };
  const handleEditInventory = (item) => { setEditingInventoryId(item.id); setItemName(item.itemName); setItemQuantity(item.quantity); setItemUnit(item.unit); setIsInventoryModalOpen(true); };
  const handleDeleteInventory = (id) => { if (window.confirm("මෙම තොග අයිතමය මකා දැමීමට ඔබට විශ්වාසද?")) axios.delete(`http://localhost:8081/api/inventory/${id}`).then(() => fetchInventory()); };
  const adjustInventoryQuantity = (item, amount) => {
    const data = { itemName: item.itemName, quantity: Math.max(0, item.quantity + amount), unit: item.unit };
    axios.put(`http://localhost:8081/api/inventory/${item.id}`, data).then(() => fetchInventory());
  };
  const clearInventoryForm = () => { setEditingInventoryId(null); setItemName(''); setItemQuantity(''); setItemUnit(''); };

  /* ═══════════════════════════════════════════════════════════════
     LOGIN SCREEN
     ═══════════════════════════════════════════════════════════════ */

  if (!isLoggedIn) {
    return (
      <div className="login-bg">
        <div className="login-orb login-orb-1" />
        <div className="login-orb login-orb-2" />
        <div className="login-orb login-orb-3" />
        <div className="login-card">
          <div className="login-brand-icon">A</div>
          <div className="login-header">
            <h1>Asha Printers</h1>
            <p>Industrial Management System</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="login-form-group">
              <label>Username</label>
              <input type="text" className="login-input" placeholder="Enter your username" required value={loginUser} onChange={e => setLoginUser(e.target.value)} />
            </div>
            <div className="login-form-group">
              <label>Password</label>
              <input type="password" className="login-input" placeholder="••••••••" required value={loginPass} onChange={e => setLoginPass(e.target.value)} />
            </div>
            <button type="submit" className="btn-login">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════════════════════════
     INVOICE VIEW
     ═══════════════════════════════════════════════════════════════ */

  if (invoiceOrder) {
    const customer = getCustomerForOrder(invoiceOrder.id) || { name: 'Unknown', phone: '-', address: '-' };
    const today = new Date().toLocaleDateString('en-GB');
    return (
      <div style={{ width: '100vw', padding: '40px 20px', backgroundColor: '#100e21', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
        <div className="print-invoice-page">
          <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginBottom: '32px' }}>
            <button onClick={() => window.print()} className="btn btn-success"><PrinterIcon /> Print Invoice</button>
            <button onClick={() => setInvoiceOrder(null)} className="btn btn-secondary">← Back</button>
          </div>
          <div style={{ borderBottom: '3px solid #0f172a', paddingBottom: '24px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ margin: 0, color: '#0f172a', fontSize: '30px', fontWeight: 900, letterSpacing: '-1px' }}>ASHA PRINTERS</h1>
              <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '13px' }}>Kandy Road, Mawathagama</p>
              <p style={{ margin: '2px 0 0', color: '#64748b', fontSize: '13px' }}>Tel: 077 123 4567 | Email: info@ashaprinters.com</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'inline-block', background: '#f1f5f9', padding: '4px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#475569', marginBottom: '8px' }}>Original Invoice</div>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Invoice: <strong style={{ color: '#0f172a' }}>#INV-{invoiceOrder.id}</strong></p>
              <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#64748b' }}>Date: {today}</p>
            </div>
          </div>
          <div style={{ marginBottom: '36px' }}>
            <h4 style={{ color: '#7c3aed', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 10px' }}>Bill To</h4>
            <strong style={{ fontSize: '17px', color: '#0f172a' }}>{customer.name}</strong>
            <p style={{ margin: '4px 0 0', color: '#475569', fontSize: '14px' }}>{customer.address}</p>
            <p style={{ margin: '2px 0 0', color: '#475569', fontSize: '14px' }}>Phone: {customer.phone}</p>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '36px' }}>
            <thead>
              <tr style={{ background: '#0f172a' }}>
                <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', textTransform: 'uppercase', fontWeight: 700, color: 'white', letterSpacing: '0.5px' }}>Description</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '11px', textTransform: 'uppercase', fontWeight: 700, color: 'white' }}>Qty</th>
                <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '11px', textTransform: 'uppercase', fontWeight: 700, color: 'white' }}>Amount (LKR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '16px', borderBottom: '1px solid #e2e8f0', fontSize: '14px' }}><strong>{invoiceOrder.description}</strong></td>
                <td style={{ padding: '16px', textAlign: 'center', borderBottom: '1px solid #e2e8f0' }}>{invoiceOrder.quantity}</td>
                <td style={{ padding: '16px', textAlign: 'right', borderBottom: '1px solid #e2e8f0', fontWeight: 600 }}>{invoiceOrder.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
              </tr>
            </tbody>
          </table>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: '300px', background: '#f8fafc', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 800, color: '#0f172a', borderTop: '2px solid #e2e8f0', paddingTop: '12px' }}>
                <span>Total</span>
                <span>Rs. {invoiceOrder.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '11px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
            <p>Signature: _______________________</p>
            <p>Thank you for your business!</p>
          </div>
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════════════════════════
     FILTERED DATA
     ═══════════════════════════════════════════════════════════════ */

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
    c.phone.includes(customerSearchQuery) ||
    c.address.toLowerCase().includes(customerSearchQuery.toLowerCase())
  );

  const filteredOrders = orders.filter(o => {
    const c = getCustomerForOrder(o.id);
    const matchSearch = o.description.toLowerCase().includes(orderSearchQuery.toLowerCase()) || (c && c.name.toLowerCase().includes(orderSearchQuery.toLowerCase()));
    if (orderStatusFilter === 'All') return matchSearch;
    return matchSearch && o.status === orderStatusFilter;
  });

  const filteredInventory = inventory.filter(i => i.itemName.toLowerCase().includes(inventorySearchQuery.toLowerCase()));

  /* ═══════════════════════════════════════════════════════════════
     CHART CONFIGS
     ═══════════════════════════════════════════════════════════════ */

  const barData = {
    labels: orders.slice(-7).map(o => o.description.substring(0, 14) + (o.description.length > 14 ? '..' : '')),
    datasets: [{
      label: 'Amount (LKR)',
      data: orders.slice(-7).map(o => o.totalAmount),
      backgroundColor: (ctx) => {
        const chart = ctx.chart;
        const { ctx: c, chartArea } = chart;
        if (!chartArea) return 'rgba(139, 92, 246, 0.6)';
        const grad = c.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
        grad.addColorStop(0, 'rgba(139, 92, 246, 0.2)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.8)');
        return grad;
      },
      borderColor: 'rgba(139, 92, 246, 0.9)',
      borderWidth: 1,
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const barOpts = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        grid: { color: 'rgba(139, 92, 246, 0.04)', drawBorder: false },
        ticks: { color: '#6b6790', font: { family: 'Inter', size: 11 } },
        border: { display: false }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#6b6790', font: { family: 'Inter', size: 11 } },
        border: { display: false }
      }
    }
  };

  const doughnutData = {
    labels: ['Completed', 'Pending'],
    datasets: [{
      data: [completedCount, pendingCount],
      backgroundColor: ['rgba(34, 197, 94, 0.7)', 'rgba(245, 158, 11, 0.7)'],
      borderColor: ['rgba(34, 197, 94, 1)', 'rgba(245, 158, 11, 1)'],
      borderWidth: 2,
      hoverOffset: 8,
    }]
  };

  const doughnutOpts = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#a5a2c0', font: { family: 'Inter', size: 12 }, padding: 16, usePointStyle: true, pointStyleWidth: 10 }
      }
    }
  };

  const tabTitles = {
    dashboard: 'Business Analytics',
    customers: 'Customer Directory',
    orders: 'Print Job Orders',
    inventory: 'Inventory Control',
  };

  /* ═══════════════════════════════════════════════════════════════
     MAIN DASHBOARD RENDER
     ═══════════════════════════════════════════════════════════════ */

  return (
    <div className="app-container">
      {/* ──────────── SIDEBAR ──────────── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo-icon">A</div>
          <span className="sidebar-brand-name">Asha Printers</span>
        </div>
        <ul className="sidebar-menu">
          {[
            { key: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
            { key: 'customers', icon: <CustomerIcon />, label: 'Customers' },
            { key: 'orders', icon: <OrderIcon />, label: 'Print Orders' },
            { key: 'inventory', icon: <InventoryIcon />, label: 'Inventory' },
          ].map(item => (
            <li key={item.key}>
              <div className={`sidebar-link ${activeTab === item.key ? 'active' : ''}`} onClick={() => setActiveTab(item.key)}>
                {item.icon} {item.label}
              </div>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout}><LogoutIcon /> Log Out</button>
        </div>
      </aside>

      {/* ──────────── MAIN ──────────── */}
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-title">{tabTitles[activeTab]}</div>
          <div className="user-profile">
            <div className="avatar">AD</div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Admin</span>
          </div>
        </header>

        <div className="content-body animate-fade-in" key={activeTab}>

          {/* ══════════════ DASHBOARD TAB ══════════════ */}
          {activeTab === 'dashboard' && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon success">💰</div>
                  <div className="stat-details"><h3>Total Revenue</h3><h2>Rs. {totalRevenue.toLocaleString()}</h2></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon warning">⏳</div>
                  <div className="stat-details"><h3>Pending Jobs</h3><h2>{pendingCount}</h2></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon danger">⚠️</div>
                  <div className="stat-details"><h3>Low Stock Alerts</h3><h2>{lowStockCount}</h2></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon primary">👥</div>
                  <div className="stat-details"><h3>Customers</h3><h2>{customers.length}</h2></div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="card">
                  <div className="card-header"><span className="card-title">Revenue by Job</span></div>
                  <div className="card-body">
                    {orders.length > 0
                      ? <Bar data={barData} options={barOpts} />
                      : <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>No data available yet.</p>
                    }
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><span className="card-title">Completion Ratio</span></div>
                  <div className="card-body" style={{ height: '300px' }}>
                    {orders.length > 0
                      ? <Doughnut data={doughnutData} options={doughnutOpts} />
                      : <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 0' }}>No data available yet.</p>
                    }
                  </div>
                </div>
              </div>

              {/* Low stock alert table */}
              <div className="card">
                <div className="card-header"><span className="card-title">⚠️ Low Stock Alerts</span></div>
                <div className="card-body" style={{ padding: 0 }}>
                  <div className="table-responsive">
                    <table className="table">
                      <thead><tr><th>Material</th><th>Stock Level</th><th>Status</th></tr></thead>
                      <tbody>
                        {inventory.filter(i => i.quantity <= 5).map(item => (
                          <tr key={item.id}>
                            <td><strong>{item.itemName}</strong></td>
                            <td style={{ color: '#f87171', fontWeight: 700 }}>{item.quantity} {item.unit}</td>
                            <td><span className="badge badge-danger">Critical</span></td>
                          </tr>
                        ))}
                        {inventory.filter(i => i.quantity <= 5).length === 0 && (
                          <tr><td colSpan="3" style={{ textAlign: 'center', color: '#4ade80', padding: '24px', fontWeight: 600 }}>✓ All stock levels are healthy</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══════════════ CUSTOMERS TAB ══════════════ */}
          {activeTab === 'customers' && (
            <>
              <div className="section-header">
                <div className="search-input-wrapper">
                  <SearchIcon />
                  <input type="text" className="search-input" placeholder="Search customers..." value={customerSearchQuery} onChange={e => setCustomerSearchQuery(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => { clearCustomerForm(); setIsCustomerModalOpen(true); }}><PlusIcon /> Add Customer</button>
              </div>
              <div className="card" style={{ padding: 0 }}>
                <div className="table-responsive">
                  <table className="table">
                    <thead><tr><th>Name</th><th>Phone</th><th>Address</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
                    <tbody>
                      {filteredCustomers.map(c => (
                        <tr key={c.id}>
                          <td><strong>{c.name}</strong></td>
                          <td>{c.phone}</td>
                          <td>{c.address}</td>
                          <td style={{ textAlign: 'right' }}>
                            <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
                              <button className="btn-icon" title="Edit" onClick={() => handleEditCustomer(c)}><EditIcon /></button>
                              <button className="btn-icon" title="Delete" style={{ color: '#f87171' }} onClick={() => handleDeleteCustomer(c.id)}><TrashIcon /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredCustomers.length === 0 && <tr><td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No customers found.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ══════════════ ORDERS TAB ══════════════ */}
          {activeTab === 'orders' && (
            <>
              <div className="section-header">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <div className="search-input-wrapper">
                    <SearchIcon />
                    <input type="text" className="search-input" placeholder="Search orders..." value={orderSearchQuery} onChange={e => setOrderSearchQuery(e.target.value)} />
                  </div>
                  <div className="tab-filters">
                    {['All', 'Pending', 'Completed'].map(s => (
                      <button key={s} className={`tab-filter-btn ${orderStatusFilter === s ? 'active' : ''}`} onClick={() => setOrderStatusFilter(s)}>{s}</button>
                    ))}
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => { clearOrderForm(); setIsOrderModalOpen(true); }}><PlusIcon /> New Print Job</button>
              </div>
              <div className="card" style={{ padding: 0 }}>
                <div className="table-responsive">
                  <table className="table">
                    <thead><tr><th>ID</th><th>Description</th><th>Qty</th><th>Value</th><th>Customer</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
                    <tbody>
                      {filteredOrders.map(o => {
                        const cust = getCustomerForOrder(o.id);
                        return (
                          <tr key={o.id}>
                            <td><code>#INV-{o.id}</code></td>
                            <td><strong>{o.description}</strong></td>
                            <td>{o.quantity}</td>
                            <td><span style={{ fontWeight: 700, color: 'var(--primary-300)' }}>Rs. {o.totalAmount.toLocaleString()}</span></td>
                            <td>{cust ? cust.name : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                            <td>
                              <span className={`badge ${o.status === 'Completed' ? 'badge-success' : 'badge-warning'}`} style={{ cursor: 'pointer' }} onClick={() => toggleOrderStatus(o)} title="Click to toggle">
                                {o.status === 'Completed' ? <><CheckIcon /> Completed</> : <><ClockIcon /> Pending</>}
                              </span>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="action-buttons" style={{ justifyContent: 'flex-end' }}>
                                <button className="btn-icon" title="Print Bill" style={{ color: 'var(--primary-300)' }} onClick={() => setInvoiceOrder(o)}><PrinterIcon /></button>
                                <button className="btn-icon" title="Edit" onClick={() => handleEditOrder(o)}><EditIcon /></button>
                                <button className="btn-icon" title="Delete" style={{ color: '#f87171' }} onClick={() => handleDeleteOrder(o.id)}><TrashIcon /></button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredOrders.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No orders found.</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ══════════════ INVENTORY TAB ══════════════ */}
          {activeTab === 'inventory' && (
            <>
              <div className="section-header">
                <div className="search-input-wrapper">
                  <SearchIcon />
                  <input type="text" className="search-input" placeholder="Search materials..." value={inventorySearchQuery} onChange={e => setInventorySearchQuery(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => { clearInventoryForm(); setIsInventoryModalOpen(true); }}><PlusIcon /> Add Material</button>
              </div>
              <div className="inventory-grid">
                {filteredInventory.map(item => {
                  const pct = Math.min(100, (item.quantity / 50) * 100);
                  let color = '#22c55e';
                  if (item.quantity <= 5) color = '#ef4444';
                  else if (item.quantity <= 15) color = '#f59e0b';
                  return (
                    <div key={item.id} className="inventory-card">
                      <div>
                        <div className="inventory-card-title">{item.itemName}</div>
                        <div className="inventory-card-stock" style={{ color }}>
                          {item.quantity} <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>{item.unit}</span>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar" style={{ width: `${pct}%`, backgroundColor: color }} />
                        </div>
                        <div style={{ marginTop: '8px', fontSize: '11px', fontWeight: 600, color: item.quantity <= 5 ? '#f87171' : 'var(--text-muted)' }}>
                          {item.quantity <= 5 ? '⚠️ Critical Low Stock' : '✓ Stock Healthy'}
                        </div>
                      </div>
                      <div className="inventory-qty-control">
                        <div style={{ display: 'flex', gap: '6px', flexGrow: 1 }}>
                          <button className="inventory-qty-btn" onClick={() => adjustInventoryQuantity(item, -1)}>−</button>
                          <button className="inventory-qty-btn" onClick={() => adjustInventoryQuantity(item, 1)}>+</button>
                        </div>
                        <div className="action-buttons">
                          <button className="btn-icon" title="Edit" onClick={() => handleEditInventory(item)}><EditIcon /></button>
                          <button className="btn-icon" title="Delete" style={{ color: '#f87171' }} onClick={() => handleDeleteInventory(item.id)}><TrashIcon /></button>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {filteredInventory.length === 0 && <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', padding: '48px' }}>No inventory items found.</div>}
              </div>
            </>
          )}
        </div>
      </main>

      {/* ══════════════ CUSTOMER MODAL ══════════════ */}
      {isCustomerModalOpen && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && (setIsCustomerModalOpen(false), clearCustomerForm())}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editingId ? 'Edit Customer' : 'New Customer'}</span>
              <button className="btn-icon" onClick={() => { setIsCustomerModalOpen(false); clearCustomerForm(); }}><CloseIcon /></button>
            </div>
            <form onSubmit={handleCustomerSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group"><label className="form-label">Full Name</label><input type="text" className="form-input" required placeholder="Customer name" value={name} onChange={e => setName(e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Phone Number</label><input type="text" className="form-input" required placeholder="077 XXX XXXX" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                  <div className="form-group"><label className="form-label">Address</label><input type="text" className="form-input" required placeholder="Full address" value={address} onChange={e => setAddress(e.target.value)} /></div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => { setIsCustomerModalOpen(false); clearCustomerForm(); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Add Customer'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════════ ORDER MODAL ══════════════ */}
      {isOrderModalOpen && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && (setIsOrderModalOpen(false), clearOrderForm())}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editingOrderId ? 'Edit Print Job' : 'New Print Job'}</span>
              <button className="btn-icon" onClick={() => { setIsOrderModalOpen(false); clearOrderForm(); }}><CloseIcon /></button>
            </div>
            <form onSubmit={handleOrderSubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Customer</label>
                    <select className="form-select" value={selectedCustomerId} onChange={e => setSelectedCustomerId(e.target.value)} required disabled={editingOrderId !== null}>
                      <option value="">— Select customer —</option>
                      {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label className="form-label">Job Description</label><input type="text" className="form-input" required placeholder="e.g. Business Cards 500pcs" value={description} onChange={e => setDescription(e.target.value)} /></div>
                  <div className="form-group row">
                    <div className="form-group"><label className="form-label">Quantity</label><input type="number" className="form-input" required placeholder="Qty" value={quantity} onChange={e => setQuantity(e.target.value)} /></div>
                    <div className="form-group"><label className="form-label">Total Amount (Rs.)</label><input type="number" step="0.01" className="form-input" required placeholder="Amount" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} /></div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => { setIsOrderModalOpen(false); clearOrderForm(); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingOrderId ? 'Update' : 'Create Job'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════════ INVENTORY MODAL ══════════════ */}
      {isInventoryModalOpen && (
        <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && (setIsInventoryModalOpen(false), clearInventoryForm())}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editingInventoryId ? 'Update Stock Item' : 'Add Stock Material'}</span>
              <button className="btn-icon" onClick={() => { setIsInventoryModalOpen(false); clearInventoryForm(); }}><CloseIcon /></button>
            </div>
            <form onSubmit={handleInventorySubmit}>
              <div className="modal-body">
                <div className="form-grid">
                  <div className="form-group"><label className="form-label">Material Name</label><input type="text" className="form-input" required placeholder="e.g. A4 Paper" value={itemName} onChange={e => setItemName(e.target.value)} /></div>
                  <div className="form-group row">
                    <div className="form-group"><label className="form-label">Quantity</label><input type="number" className="form-input" required placeholder="Stock qty" value={itemQuantity} onChange={e => setItemQuantity(e.target.value)} /></div>
                    <div className="form-group"><label className="form-label">Unit</label><input type="text" className="form-input" required placeholder="e.g. Reams" value={itemUnit} onChange={e => setItemUnit(e.target.value)} /></div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => { setIsInventoryModalOpen(false); clearInventoryForm(); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingInventoryId ? 'Update' : 'Add Material'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
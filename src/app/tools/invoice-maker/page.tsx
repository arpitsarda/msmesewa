"use client";

import React, { useState } from 'react';

export default function InvoiceMaker() {
  const [invoice, setInvoice] = useState({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    fromName: 'My Company',
    fromAddress: '123 Business Street',
    toName: 'Client Name',
    toAddress: '456 Client Avenue',
    notes: 'Thank you for your business!',
  });

  const [items, setItems] = useState([
    { id: 1, desc: 'Consulting Services', qty: 1, price: 15000 },
  ]);

  const [taxRate, setTaxRate] = useState(18);

  const handleInvoiceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInvoice({ ...invoice, [e.target.name]: e.target.value });
  };

  const addItem = () => {
    setItems([...items, { id: Date.now(), desc: '', qty: 1, price: 0 }]);
  };

  const updateItem = (id: number, field: string, value: string | number) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1200px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>Invoice Maker</h1>
        <button className="btn btn-primary" onClick={() => window.print()}>🖨️ Print / Save PDF</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Editor */}
        <div className="glass-panel no-print" style={{ padding: '2rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Invoice Details</h3>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Invoice Number</label>
              <input type="text" name="invoiceNumber" className="input-control" value={invoice.invoiceNumber} onChange={handleInvoiceChange} />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>Date</label>
              <input type="date" name="date" className="input-control" value={invoice.date} onChange={handleInvoiceChange} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div className="input-group" style={{ flex: 1 }}>
              <label>From (Your Business)</label>
              <textarea name="fromName" className="input-control" value={invoice.fromName} onChange={handleInvoiceChange} rows={1} />
              <textarea name="fromAddress" className="input-control" value={invoice.fromAddress} onChange={handleInvoiceChange} rows={2} style={{ marginTop: '0.5rem' }} placeholder="Address" />
            </div>
            <div className="input-group" style={{ flex: 1 }}>
              <label>To (Client)</label>
              <textarea name="toName" className="input-control" value={invoice.toName} onChange={handleInvoiceChange} rows={1} />
              <textarea name="toAddress" className="input-control" value={invoice.toAddress} onChange={handleInvoiceChange} rows={2} style={{ marginTop: '0.5rem' }} placeholder="Address" />
            </div>
          </div>

          <h4 style={{ marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>Line Items</h4>
          {items.map((item, index) => (
            <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', alignItems: 'center' }}>
              <input 
                type="text" className="input-control" value={item.desc} placeholder="Description" style={{ flex: 2 }}
                onChange={e => updateItem(item.id, 'desc', e.target.value)}
              />
              <input 
                type="number" className="input-control" value={item.qty} placeholder="Qty" style={{ flex: 1 }}
                onChange={e => updateItem(item.id, 'qty', Number(e.target.value))}
              />
              <input 
                type="number" className="input-control" value={item.price} placeholder="Price" style={{ flex: 1 }}
                onChange={e => updateItem(item.id, 'price', Number(e.target.value))}
              />
              <button className="btn btn-outline" onClick={() => removeItem(item.id)} style={{ padding: '0.5rem', border: '1px solid var(--danger)', color: 'var(--danger)' }}>X</button>
            </div>
          ))}
          <button className="btn btn-outline" onClick={addItem} style={{ marginTop: '1rem', width: '100%' }}>+ Add Item</button>

          <div className="input-group" style={{ marginTop: '2rem' }}>
            <label>Tax Rate (%)</label>
            <input type="number" className="input-control" value={taxRate} onChange={e => setTaxRate(Number(e.target.value))} />
          </div>
        </div>

        {/* Preview / Print Area */}
        <div className="invoice-preview glass-panel print-area" style={{ padding: '3rem', backgroundColor: 'white', color: 'black' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #eee', paddingBottom: '2rem', marginBottom: '2rem' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', color: '#333', margin: 0 }}>INVOICE</h1>
              <p style={{ color: '#666', marginTop: '0.5rem' }}>#{invoice.invoiceNumber}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h3 style={{ margin: 0, color: '#333' }}>{invoice.fromName}</h3>
              <p style={{ color: '#666', whiteSpace: 'pre-wrap', marginTop: '0.5rem' }}>{invoice.fromAddress}</p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem' }}>
            <div>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>Bill To:</p>
              <h4 style={{ margin: 0, color: '#333' }}>{invoice.toName}</h4>
              <p style={{ color: '#666', whiteSpace: 'pre-wrap', marginTop: '0.5rem' }}>{invoice.toAddress}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, color: '#666' }}>Date: <span style={{ color: '#333', fontWeight: 'bold' }}>{invoice.date}</span></p>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee', color: '#666', textAlign: 'left' }}>
                <th style={{ padding: '1rem 0' }}>Description</th>
                <th style={{ padding: '1rem 0', textAlign: 'center' }}>Qty</th>
                <th style={{ padding: '1rem 0', textAlign: 'right' }}>Price</th>
                <th style={{ padding: '1rem 0', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '1rem 0' }}>{item.desc || 'Item Description'}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'center' }}>{item.qty}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right' }}>₹{item.price.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '1rem 0', textAlign: 'right' }}>₹{(item.qty * item.price).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ width: '300px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#666' }}>Subtotal:</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '2px solid #eee', paddingBottom: '1rem' }}>
                <span style={{ color: '#666' }}>Tax ({taxRate}%):</span>
                <span>₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold' }}>
                <span>Total:</span>
                <span style={{ color: '#4f46e5' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          
          <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #eee', color: '#666', textAlign: 'center' }}>
            <p>{invoice.notes}</p>
          </div>
        </div>

      </div>
      
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0 !important;
            box-shadow: none !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

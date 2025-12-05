import React from 'react';

export default function TransactionList() {

        return (
        <>
            <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Transactions</h1>
            
            </div>
    
            {/* Filters */}
            <div className="bg-white shadow rounded p-4 mb-6">
            <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
                <span>🧰</span> Filters
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
                <select className="border rounded p-2 w-full">
                    <option>All Types</option>
                    <option>Income</option>
                    <option>Expense</option>
                </select>
                <select className="border rounded p-2 w-full">
                    <option>All Categories</option>
                    <option>Transport</option>
                    <option>Food</option>
                    <option>Clothes</option>
                    <option>Personal</option>
                    <option>Education</option>
                    <option>Health Care</option>
                    <option>Utilities</option>
                </select>
                <select className="border rounded p-2 w-full">
                    <option>Sort by Date</option>
                    <option>Newest</option>
                    <option>Oldest</option>
                </select>
            </div>
            </div>
    
            {/* Transaction Table */}
        </div>
    </>
    );
  }
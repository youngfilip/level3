import React, { useState, useEffect } from 'react';

import '../index.css'

const Fetch = () => {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("")

    useEffect(() => {
        let isActive = true;

        const fetchJson = async (url) => {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Request failed (${response.status})`);
            }
            return response.json();
        };

        const loadProducts = async () => {
            const [fakeStoreResult, dummyJsonResult] = await Promise.allSettled([
                fetchJson('https://fakestoreapi.com/products'),
                fetchJson('https://dummyjson.com/products?limit=0'),
            ]);

            if (!isActive) return;

            const fakeStoreProducts = fakeStoreResult.status === 'fulfilled'
                ? Array.isArray(fakeStoreResult.value)
                    ? fakeStoreResult.value.map((product) => ({ ...product, source: 'fake' }))
                    : []
                : [];
            const dummyJsonProducts = dummyJsonResult.status === 'fulfilled'
                ? Array.isArray(dummyJsonResult.value?.products)
                    ? dummyJsonResult.value.products.map((product) => ({
                        ...product,
                        image: product.thumbnail || product.images?.[0] || '',
                        source: 'dummy',
                    }))
                    : []
                : [];

            if (fakeStoreResult.status === 'rejected') {
                console.error('Fake Store products could not be loaded:', fakeStoreResult.reason);
            }
            if (dummyJsonResult.status === 'rejected') {
                console.error('DummyJSON products could not be loaded:', dummyJsonResult.reason);
            }
            if (fakeStoreProducts.length === 0 && dummyJsonProducts.length === 0) {
                setError('Unable to load products from either source.');
            }

            setProducts([...fakeStoreProducts, ...dummyJsonProducts]);
            setLoading(false);
        };

        loadProducts();
        return () => {
            isActive = false;
        };
    }, []);

    if (loading) {
        return <h2>Loading products....</h2>
    }
    if (error) {
        return <h1 style={{ color: 'red' }}>Error: {error}</h1>
    }

    return (

        <div>
            <h1 style={{ textAlign: 'center', padding: '20px' }}>All Products</h1>

            <div >
                <div style={{ display: 'flex', gap: "2em", flexWrap: 'wrap', justifyContent: 'center' }}>
                    {products.map((product) => (
                        <div key={`${product.source}-${product.id}`} className="product-card">
                            <img src={product.image} alt="" style={{ width: '300px' }} />
                            <h2>{product.title}</h2>
                            <p>{product.description}</p>
                            <h4>{product.price}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </div>





    )
}

export default Fetch
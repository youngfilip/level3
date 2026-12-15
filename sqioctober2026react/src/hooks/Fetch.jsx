import { useState, useEffect } from 'react';
import { useStore } from '../context/useStore';
import { useAuth } from '../context/auth';

import '../index.css'

const Fetch = () => {
    const { searchTerm, addToCart } = useStore();
    const { apiUrl, token } = useAuth();
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("")

    useEffect(() => {
        let isActive = true;

        const fetchJson = async (url, options) => {
            const response = await fetch(url, options);
            if (!response.ok) {
                throw new Error(`Request failed (${response.status})`);
            }
            return response.json();
        };

        const loadProducts = async () => {
            const requests = [
                fetchJson('https://fakestoreapi.com/products'),
                fetchJson('https://dummyjson.com/products?limit=0'),
                token
                    ? fetchJson(`${apiUrl}/products/getallproducts`, {
                        headers: { Authorization: `Bearer ${token}` },
                    })
                    : Promise.resolve({ data: { products: [] } }),
            ];
            const [fakeStoreResult, dummyJsonResult, vendorResult] = await Promise.allSettled(requests);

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
            const vendorProducts = vendorResult.status === 'fulfilled'
                ? Array.isArray(vendorResult.value?.data?.products)
                    ? vendorResult.value.data.products.map((product) => ({
                        ...product,
                        id: product._id,
                        image: product.product_image,
                        source: 'vendor',
                    }))
                    : []
                : [];

            if (fakeStoreResult.status === 'rejected') {
                console.error('Fake Store products could not be loaded:', fakeStoreResult.reason);
            }
            if (dummyJsonResult.status === 'rejected') {
                console.error('DummyJSON products could not be loaded:', dummyJsonResult.reason);
            }
            if (vendorResult.status === 'rejected') {
                console.error('Vendor products could not be loaded:', vendorResult.reason);
            }
            if (fakeStoreProducts.length === 0 && dummyJsonProducts.length === 0 && vendorProducts.length === 0) {
                setError('Unable to load products from either source.');
            }

            setProducts([...fakeStoreProducts, ...dummyJsonProducts, ...vendorProducts]);
            setLoading(false);
        };

        loadProducts();
        return () => {
            isActive = false;
        };
    }, [apiUrl, token]);

    if (loading) {
        return <h2>Loading products....</h2>
    }
    if (error) {
        return <h1 style={{ color: 'red' }}>Error: {error}</h1>
    }

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.trim().toLowerCase()),
    );

    return (

        <div>
            <h1 style={{ textAlign: 'center', padding: '20px' }}>All Products</h1>

            <div >
                <div style={{ display: 'flex', gap: "2em", flexWrap: 'wrap', justifyContent: 'center' }}>
                    {filteredProducts.map((product) => (
                        <div key={`${product.source}-${product.id}`} className="product-card">
                            <img src={product.image} alt={product.title} style={{ width: '300px' }} />
                            <h2>{product.title}</h2>
                            <p>{product.description}</p>
                            <h4>€{Number(product.price).toFixed(2)}</h4>
                            <button className="product-add-to-cart" type="button" onClick={() => addToCart(product)}>
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
                {filteredProducts.length === 0 && <p className="products-no-results">No products match your search.</p>}
            </div>
        </div>





    )
}

export default Fetch
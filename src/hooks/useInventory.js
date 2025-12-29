import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    query,
    where,
    orderBy,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

export function useInventory() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        if (!user) return;

        const productsRef = collection(db, 'shops', user.uid, 'products');
        const q = query(productsRef, orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q,
            (snapshot) => {
                const productsData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setProducts(productsData);
                setLoading(false);
            },
            (err) => {
                console.error('Error fetching products:', err);
                setError(err.message);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [user]);

    const addProduct = async (product) => {
        if (!user) return;
        const productsRef = collection(db, 'shops', user.uid, 'products');
        await addDoc(productsRef, {
            ...product,
            createdAt: serverTimestamp()
        });
    };

    const updateProduct = async (id, product) => {
        if (!user) return;
        const productRef = doc(db, 'shops', user.uid, 'products', id);
        await updateDoc(productRef, product);
    };

    const deleteProduct = async (id) => {
        if (!user) return;
        const productRef = doc(db, 'shops', user.uid, 'products', id);
        await deleteDoc(productRef);
    };

    return { products, loading, error, addProduct, updateProduct, deleteProduct };
}

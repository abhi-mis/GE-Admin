import { useState, useEffect } from 'react';
import { 
  collection, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  orderBy, 
  query,
  getDocs,
  Timestamp // Add this import
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { FormData } from '../types';

export const useFormData = () => {
  const [formData, setFormData] = useState<FormData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('Setting up Firebase listener...');
    
    const testConnection = async () => {
      try {
        console.log('Testing Firebase connection...');
        const testQuery = collection(db, 'contacts'); // Changed from 'formSubmissions'
        const snapshot = await getDocs(testQuery);
        console.log('Firebase connection successful!');
        console.log('Number of documents:', snapshot.size);
        
        snapshot.forEach((doc) => {
          console.log('Document ID:', doc.id);
          console.log('Document data:', doc.data());
        });
      } catch (err) {
        console.error('Firebase connection test failed:', err);
        setError(`Connection test failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
        setLoading(false);
        return;
      }
    };

    testConnection();

    // Set up real-time listener - UPDATED COLLECTION NAME
    const q = query(collection(db, 'contacts'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        console.log('Received snapshot update');
        console.log('Snapshot size:', snapshot.size);
        
        const data: FormData[] = snapshot.docs.map(doc => {
          const docData = doc.data();
          console.log('Processing document:', doc.id, docData);
          
          // Handle different timestamp formats
          let timestamp: Date;
          if (docData.timestamp instanceof Timestamp) {
            timestamp = docData.timestamp.toDate();
          } else if (typeof docData.timestamp === 'string') {
            timestamp = new Date(docData.timestamp);
          } else {
            timestamp = new Date();
          }
          
          return {
            id: doc.id,
            name: docData.name || '',
            email: docData.email || '',
            subject: docData.subject || '',
            message: docData.message || '',
            timestamp: timestamp
          };
        });
        
        console.log('Processed data:', data);
        setFormData(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error('Firebase listener error:', err);
        setError(`Listener error: ${err.message}`);
        setLoading(false);
      }
    );

    return () => {
      console.log('Cleaning up Firebase listener');
      unsubscribe();
    };
  }, []);

  const deleteFormData = async (id: string) => {
    try {
      console.log('Deleting document:', id);
      await deleteDoc(doc(db, 'contacts', id)); // Changed from 'formSubmissions'
      console.log('Document deleted successfully');
    } catch (err) {
      console.error('Delete error:', err);
      setError(err instanceof Error ? err.message : 'Error deleting data');
      throw err;
    }
  };

  return { formData, loading, error, deleteFormData };
};
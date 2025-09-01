import { useState , useEffect} from "react";
import {nanoid} from 'nanoid';
import ContactFrom from "./components/ContactFrom/ContactForm";
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import './App.css';

// Başlangıç test verileri
const initialContacts = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
];
export default function App() {
  // Kişiler state'i
  const [contacts, setContacts] = useState(() => {
    // LocalStorage'dan kişileri al veya başlangıç verilerini kullan
    const savedContacts = localStorage.getItem('phonebook-contacts');
    return savedContacts ? JSON.parse(savedContacts) : initialContacts;
  });

  // Arama terimi state'i
  const [searchTerm, setSearchTerm] = useState('');

  // Kişiler değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('phonebook-contacts', JSON.stringify(contacts));
  }, [contacts]);

  // Yeni kişi ekleme fonksiyonu
  const handleAddContact = (contactData) => {
    const newContact = {
      id: nanoid(), // Benzersiz ID oluştur
      ...contactData,
    };
    setContacts(prevContacts => [...prevContacts, newContact]);
  };

  // Kişi silme fonksiyonu
  const handleDeleteContact = (contactId) => {
    setContacts(prevContacts =>
      prevContacts.filter(contact => contact.id !== contactId)
    );
  };

  // Filtrelenmiş kişileri hesapla
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
 return (
    <div className="app">
      <h1 className="appTitle">📞 Phonebook</h1>
      
      <ContactFrom onAddContact={handleAddContact} />
      
      <SearchBox value={searchTerm} onChange={setSearchTerm} />
      
      <ContactList
        contacts={filteredContacts}
        onDeleteContact={handleDeleteContact}
      />
    </div>
  );
}
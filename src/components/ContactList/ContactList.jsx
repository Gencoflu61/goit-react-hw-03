import styles from './ContactList.module.css';
import Contact from './Contact';

export default function ContactList({contacts, onDeleteContact}) {
    return (
        <div className={styles.contactList}>
            <h2 className={styles.title}>Kişi Listesi</h2>
            {contacts.length === 0 ? (
                <p className={styles.emptyMessage}>Rehberde hiç kişi yok.</p>
            ) : (
             <ul className={styles.list}>
                {contacts.map(contact => (
                    <Contact
                    key={contact.id}
                    contact={contact}
                    onDelete={onDeleteContact}
                    />
                ))}
             </ul>
            )}
        </div>
    );
}
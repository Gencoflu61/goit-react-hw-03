import styles from './Contact.module.css';

export default function Contact({contact, onDelete}) {
    return (
        <li className={styles.contact}>
            <div className={styles.info}>
                <span className={styles.name}>{contact.name}</span>
                <span className={styles.number}>{contact.number}</span>
            </div>
            <button 
            className={styles.deleteButton}
            type='button'
            onClick={() => onDelete(contact.id)}>Sil</button>
        </li>
    );
}
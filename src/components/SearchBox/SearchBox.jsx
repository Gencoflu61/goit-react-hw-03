import styles from './SearchBox.module.css';

export default function SearchBox({value, onChange}) {
    return (
        <div className={styles.searchBox}>
         <h3 className={styles.title}>Kişi Ara</h3>
         <input 
         type="text"
         value={value}
         onChange={e => onChange(e.target.value)}
         placeholder='İsim ile ara ...'
         className={styles.input} />
        </div>
    );
}
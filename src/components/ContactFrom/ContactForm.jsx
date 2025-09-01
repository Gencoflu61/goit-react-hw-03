import { useFormik } from "formik";
import * as Yup from 'yup';
import styles from './ContactForm.module.css';

//Form doğrulama şeması
const validationSchema = Yup.object({
    name: Yup.string()
    .min(3, 'İsim en az 3 karakter olmalıdır')
    .max(50, 'İsim en fazla 50 karakter olmalıdır')
    .required('İsim zorunludur'),
    number: Yup.string()
    .min(3, 'Telefon numarası en az 3 karakter olmalıdır')
    .max(20, 'Telefon numarası en fazla 50 karakter olmalıdır')
    .required('Telefon numarası zorunludur'),
});

export default function ContactForm({onAddContact}){
    const formik = useFormik({
        initialValues: {
            name:'',
            number:'',
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            onAddContact(values);
            resetForm();
        },
    });
    return (
        <form className={styles.form}
         onSubmit={formik.handleSubmit}>
            <h2 className={styles.title}>Yeni Kişi Ekle</h2>
            <div clasName={styles.formGroup}>
                <label htmlFor="name"
                className={styles.label}>
                    İsim:
                </label>
                <input type="text"
                className={styles.input}
                id='name'
                name='name'
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                placeholder='Name'/>
                {formik.touched.name && formik.errors.name ? (
                    <div className={styles.error}>{formik.errors.name}</div>
                ) : null}
            </div>
            <div className={styles.formGroup}>
                <label htmlFor="number" className={styles.label}>
                    Telefon:
                </label>
                <input type="text"
                className={styles.input}
                id='number'
                name='number'
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.number}
                placeholder='number' />
                {formik.touched.number && formik.errors.number ?(
                    <div className={styles.error}>{formik.errors.number}</div>
                ) : null}
            </div>
              <button className={styles.submitButton} type='sybmit'>
                Kişiyi Ekle
              </button>
         </form>
    )
}
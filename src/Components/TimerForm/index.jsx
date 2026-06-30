import styles from './TimerForm.module.css'
import { useRef } from 'react';

const TimerForm = ({ setTimers }) => {
    const nameInputRef = useRef(null);

    const handleFormSubmit = (event) => {
        event.preventDefault();

        const form = event.target;

        const newTimer = Object.fromEntries(new FormData(form));

        newTimer.id = Date.now();
        newTimer.duration = parseInt(newTimer.duration);

        if (newTimer.name && newTimer.duration) {
            setTimers((timers) => [...timers, newTimer]);
            form.reset();
            nameInputRef.current.focus();
        } else {
            { alert('Campo Vazio') }
            
        }
    }


    return (
        <form className={styles.form} onSubmit={handleFormSubmit}>
            <input type="text"
                ref={nameInputRef}
                name='name'
                placeholder='Nome'
                className={styles.input} />

            <input type='number'
                name='duration'
                placeholder='Duração (segundos)'
                className={styles.input} min='1' />

            <input type="submit" value="+ " className={styles.submitButton} />
        </form>
    )
}

export default TimerForm;
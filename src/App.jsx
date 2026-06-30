import styles from './App.module.css'
import TimerForm from './Components/TimerForm'
import Timer from './Components/Timer/index';
import { useState } from 'react'

function App() {

  const [timers, setTimers] = useState([]);

  const deleteTimer = (timerid) => { setTimers(timers.filter(({ id }) => { return id !== timerid })) }

  return (<>

    <main className={styles.main}>
      <h1 className={styles.teste}>Timers </h1>

      <TimerForm setTimers={setTimers} />

      <div className={styles.timers}>
        {
          timers.map((timer) => (<Timer key={timer.id} {...timer} deleteTimer={deleteTimer} />))// Chamando componente e passando rest properties
        }
      </div>{/* Renderezaçao dos elementos inseridos  */}

    </main> {/* Main principal  */}

  </>
  )
}

export default App

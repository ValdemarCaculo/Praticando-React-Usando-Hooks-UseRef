import { useState, useEffect, useRef } from 'react'
import style from '../Timer/Timer.module.css'
import Loading from '../Loading/index'

function index({ id, name, duration, deleteTimer }) {
    const [timeLeft, setTimeLeft] = useState(duration);
    const [running, setRunning] = useState(false);

    const intervalId = useRef(null);

    useEffect(() => {
        if (timeLeft === 0) {
            clearInterval(intervalId.current);
            setRunning(false);
        }
    }, [timeLeft, intervalId]);

    useEffect(() => {
        return () => {

            clearInterval(intervalId.current)
        }
    })


    const handleStartClick = () => {
        setRunning(true);
        intervalId.current = setInterval(() => {
            setTimeLeft((seg) => seg - 1);

        }, 1000);


    }

    const handleDelte = () => {
        if (confirm(`Quer remover o timer "${name}"`)) { deleteTimer(id) }
    };

    return (<>
        <section className={style.box}>
            <header className={style.header}>
                <h2 >
                    {name} <span className={style.initialDuration}>({duration})s</span>
                </h2>

                <button className={`${style.button} ${style.delete}`} onClick={handleDelte}  > Delete</button>
            </header>

            <div className={style.details}>
                <div className={style.timeLeft}>
                    <span>{timeLeft !== 0 ? timeLeft : "TERMINADO"}</span>
                </div>
                {
                    !running ?
                        (
                            timeLeft > 0 &&
                            <button className={`${style.button} ${style.start}`} onClick={handleStartClick} >Iniciar</button>
                        )
                        : <Loading />
                }
            </div>


        </section>
    </>

    )
}

export default index
import { replace, useNavigate } from "react-router-dom"
import Container from "../../../components/layouts/container/Container"

import s from './NotFoundPage.module.scss'

export default function NotFoundPage(){

    const navigate = useNavigate()

    const goHome = () => {
        navigate('/', {replace:true})
        window.scrollTo({top:0, left:0, behavior:'auto'})
    }

    return(
    <>
        <div className={s.page}>
            <main className={s.main}>
                <Container>
                    <div className={s.content}>
                        <h1 className={s.code}>404</h1>
                        <h2 className={s.title}>Конструкция не найдена</h2>
                        <p className={s.description}>Видимо конструция ещё не была сварена нашими мастерами или ссылка была утеряна при траснпортировке</p>
                        <button className={s.button} onClick={goHome}>Вернуться на главную</button>
                    </div>
                </Container>
            </main>
        </div>
    </>)
}
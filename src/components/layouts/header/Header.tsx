import { NavLink, useLocation, useNavigate } from "react-router-dom"
import logoMarkUrl, {ReactComponent as LogoMark} from '../../../assets/brand/logo_ss_rigth_text_1.svg'

import Container from "../container/Container"
import s from "./Header.module.scss"
import { useEffect, useState } from "react"

export default function Header(){

    const navigate = useNavigate()
    const location = useLocation()

    const [open, setOpen] = useState(false)


    const navItems = [
        {label:'Услуги', to:'/services'},
        {label:'Проекты', to:'/projects'},
        {label:'Контакты', to:'/contacts'},
    ]

    useEffect(()=>{
        if(open){
            document.body.style.overflow = 'hidden'
        } else{
            document.body.style.overflow = ''
        }
        return () => {document.body.style.overflow = ''}
    },[open])

    const scrollTopInstance = () => {
        window.scrollTo({top:0, left:0, behavior:"auto"})
    }

    const goHomebyLogo = (e:React.MouseEvent) =>{
        e.preventDefault()
        setOpen(false)
        navigate("/", {replace: location.pathname === '/'})
        scrollTopInstance()

    }

    const handleLinkClick = () => {
        setOpen(false)
        scrollTopInstance()
    }


    return(<>
        <header className={s.header}>
            <Container className={s.containerHeader}>
                <div className={s.row}>
                    <NavLink to="/"
                    className={s.brand}
                    onClick={goHomebyLogo}
                    aria-label="На главную">
                        <span className={s.logoWrap} aria-hidden="true">
                            <h2>LOGO</h2>
                            {/* <LogoMark className={s.logoSvg}/>    Потом переделаю когда захочу повозиться с дизайном, пока планирую больше уделять времени концепту и практике  */} 
                        </span>
                    </NavLink>

                    <nav className={s.nav}>
                        {navItems.map((i) => (
                            <NavLink key={i.label} to={i.to} className={s.link}>{i.label}</NavLink>
                        ))}
                    </nav>

                    <div className={s.right}>
                        <button className={s.phone}>+7(000)000-00-00</button>
                        
                        <button
                            className={s.burger}
                            aria-expanded={open}
                            aria-label={open ? "Закрыть меню" : "открыть меню"}
                            onClick={() => setOpen(!open)}>
                                <span className={s.burgerIcon}></span>
                            </button>
                    </div>


                </div>
            </Container>

            <div className={`${s.mobile} ${open ? s.mobileOpen : ''}`}>
                <div className={s.mobileBackdrop} onClick={() => setOpen(false)}>

                    <div className={s.mobilePanel}>
                        <nav className={s.mobileNav}>
                            {navItems.map((item) => (
                                <NavLink 
                                    key={item.label}
                                    to={item.to}
                                    className={({isActive}) => isActive ? `${s.mobileLink} ${s.mobileLinkActive}` : s.mobileLink}
                                    onClick={handleLinkClick}>
                                        {item.label}
                                    </NavLink>
                            ))}

                            <a href="tel:+70000000000" className={s.mobilePhone} onClick={() => setOpen(false)}>
                                Позвонить: +7 (000) 000-00-00
                            </a>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    </>)
}
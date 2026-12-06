import '../components-styles/navbar.css'

export function Navbar() {
    return (
        <nav className="navbar">
            <strong><a href="#home">Xander<span>Dev</span></a></strong>
            <ul>
                <li><a href="#home">Inicio</a></li>
                <li><a href="#about">Sobre mí</a></li>
                <li><a href="#projects">Proyectos</a></li>
                <li><a href="#contact">Contacto</a></li>
            </ul>
        </nav>
    )
}



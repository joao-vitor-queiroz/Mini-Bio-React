import Profile from "./profile";
import styles from "./minibio.module.css";

export default function Minibio() {
    return(
        <div className={styles.containerMinibio}>
            <Profile />
            <h2>Sobre mim</h2>
            <p>Meu nome é João Vitor, tenho 19 anos e sou estudante de Sistemas para internet na Universidade Católica De Pernambuco.</p>
        </div>
    )
}
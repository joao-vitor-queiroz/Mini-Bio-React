import styles from "./profile.module.css";

export default function Profile() {
    return(
        <div className={styles.containerProfile}>
            <img className={styles.foto} src="/minhafoto.png" alt="Minha Foto" />
            <h1 className={styles.nome}>João Vitor</h1>
        </div>
    );
}
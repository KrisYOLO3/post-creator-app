import styles from './Header.module.css';
import { BiMessageSquareDetail } from "react-icons/bi";
import { MdPostAdd } from "react-icons/md";
import Button from '../Button/Button';

export default function Header({onShowForm}){
    return (
        <header className={styles.header}>
            <h2><BiMessageSquareDetail className={styles['icon-logo']} />React Poster</h2>
            <Button className={styles['btn-add']} onClick={onShowForm}><MdPostAdd className={styles['icon-add']} />New Post</Button>
        </header>
    )
}
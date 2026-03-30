import styles from './Post.module.css'
import { AiOutlineDelete } from "react-icons/ai";

export default function Post({post, onDeletePost}){
    return (
        <li className = {styles.post}>
            <h4 >{post?.name}</h4>
            <p>{post?.text}</p>
            <button className = {styles.deleteBtn} onClick={() => onDeletePost(post.id)}>
                <AiOutlineDelete />
            </button>
        </li>
    )
}
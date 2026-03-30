import styles from './NewPostForm.module.css';
import Button from '../Button/Button';
import { useState} from 'react';

export default function NewPostForm({onAddPost, onCancel, posts,  handleShowForm}){

    const [name, setName] = useState('');
    const [text, setText] = useState('');


    const addNewPost = (e)=>{
        e.preventDefault();
        if (!name.trim() || !text.trim()) return;
        const newPost = {
            id: posts.length>0 ? posts[posts.length-1].id+1 : 1,
            text,
            name,
        }
        onAddPost(newPost);
        handleShowForm();
        setName('');
        setText('');
    }


    return (
        <form id={styles.form} onSubmit = {addNewPost}>
            <div className={styles.name}>
                <label htmlFor='text'>Text</label>
                <textarea id = 'text' type='text' className={styles.textarea} value={text} onChange={(e)=>setText(e.target.value)}/>
            </div>
            <div className={styles.text}>
                <label htmlFor='name'>Your name</label>
                <input id = 'name' type='text' className={styles.input} value={name} onChange={(e)=>setName(e.target.value)}/>
            </div>
            <div className={styles.btns}>
                <Button className={styles['btn-cancel']} onClick={onCancel} type = 'button'>Cancel</Button>
                <Button className={styles['btn-submit']}>Submit</Button>
            </div>
        </form>
        
    )
}
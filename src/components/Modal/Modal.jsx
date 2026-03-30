import styles from './Modal.module.css';
import NewPostForm from '../NewPostForm/NewPostForm';



export default function Modal({onAddPost, onCancel, posts, handleShowForm}){

    const handleCloseForm = (e)=>{
        if (e.target === e.currentTarget)
        handleShowForm()
    }


    return(
        <div className={styles.modal} onClick = {handleCloseForm}>
            <NewPostForm onAddPost={onAddPost} onCancel={onCancel}  posts={posts} handleShowForm={handleShowForm} />
        </div>

    )

}
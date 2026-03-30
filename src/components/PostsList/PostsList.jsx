import Post from '../Post/Post';
import styles from './PostList.module.css'

export default function PostsList({posts, onDeletePost}){

    return (
        <ul className={styles.postList}>
            {posts?.map((post)=> 
                <Post key = {post.id} post={post} onDeletePost={onDeletePost}/>)}
        </ul>
    )
}
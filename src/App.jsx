import './App.css';
import { useState} from 'react';
import PostsList from './components/PostsList/PostsList';
import Header from './components/Header/Header';
import Modal from './components/Modal/Modal';
import ContentBox from './components/ContentBox/ContentBox';
import useSavePostsInStorage from './hook/useSavePostsInStoradge';

function App() {
  const [posts, setPosts] = useSavePostsInStorage('posts', []);
  const [showForm, setShowForm] = useState(false);


// show modal form
  const handleShowForm = ()=>{
    setShowForm(prev=> !prev)
  }
 
// close form
  const handleCancel = ()=>{
      handleShowForm()
} 

// add new post
  const handleSetPosts = (newpost)=>{
    if (!newpost) return;
    setPosts(prev=> [...prev, newpost])
  } 

// delete post
  const handleDeletePost = (id)=>{
    setPosts(prev=> prev.filter(post=> post.id !== id))
  }

  
  return (
    <ContentBox> 
      <Header onShowForm = {handleShowForm}/>
      {posts.length > 0 
                      ?<PostsList posts={posts}  onDeletePost={handleDeletePost}/> 
                      :<div className='no-posts'>
                        <h3>There are no post yet</h3>
                        <p>Start adding some</p>
                        </div>
      }
      
      {showForm && (<Modal onAddPost = {handleSetPosts} 
                          onCancel={handleCancel} 
                          posts={posts} 
                          handleShowForm={handleShowForm}
                          onDeletePost = {handleDeletePost} />) 
      }
    </ContentBox>
  )
}

export default App

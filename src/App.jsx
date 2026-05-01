import { useEffect } from 'react'

import { useDispatch, useSelector } from 'react-redux'

import { fetchPosts } from './redux/postSlice'

function App() {

  const dispatch = useDispatch()

  const { loading, posts, error } = useSelector(
    (state) => state.posts
  )

  useEffect(() => {

    dispatch(fetchPosts())

  }, [dispatch])

  return (

    <div style={{ padding: '20px' }}>

      <h1>Redux Thunk API Example</h1>

      {/* Loading */}
      {loading && <h2>Loading...</h2>}

      {/* Error */}
      {error && <h2>Error: {error}</h2>}

      {/* Success */}
      {posts.map((post) => (

        <div
          key={post.id}
          style={{
            border: '1px solid gray',
            padding: '10px',
            marginBottom: '10px',
          }}
        >

          <h3>{post.title}</h3>

          <p>{post.body}</p>

        </div>
      ))}

    </div>
  )
}

export default App
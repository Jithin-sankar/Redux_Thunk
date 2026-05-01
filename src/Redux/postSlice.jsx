import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import axios from 'axios'

/*
Thunk API Call
*/

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',

  async () => {

    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/posts'
    )

    return response.data
  }
)

const postSlice = createSlice({

  name: 'posts',

  initialState: {
    loading: false,
    posts: [],
    error: '',
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      // Loading
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true
      })

      // Success
      .addCase(fetchPosts.fulfilled, (state, action) => {

        state.loading = false

        state.posts = action.payload

        state.error = ''
      })

      // Error
      .addCase(fetchPosts.rejected, (state, action) => {

        state.loading = false

        state.posts = []

        state.error = action.error.message
      })
  },
})

export default postSlice.reducer
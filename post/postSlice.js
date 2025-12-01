import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle',
  errorFetch: null,
  errorPost: null,
  success: null,
};

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async () => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=10'
    );
    if (!response.ok) throw new Error('Error al obtener publicaciones');
    return await response.json();
  }
);

export const addPost = createAsyncThunk(
  'posts/addPost',
  async (newPost) => {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost),
      }
    );
    if (!response.ok) throw new Error('Error al crear publicación');
    return await response.json();
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.success = null;
      state.errorFetch = null;
      state.errorPost = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // GET
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.errorFetch = null;
        state.success = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state) => {
        state.status = 'failed';
        state.errorFetch = "Error al obtener publicaciones";
      })

      // POST
      .addCase(addPost.pending, (state) => {
        state.status = 'loadingPost';
        state.errorPost = null;
        state.success = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.status = 'succeededPost';

        const uniquePost = {
          ...action.payload,
          id: Date.now()
        };

        state.items.unshift(uniquePost);
        state.success = "Publicación creada correctamente";
      })
      .addCase(addPost.rejected, (state) => {
        state.status = 'failedPost';
        state.errorPost = "Error al crear publicación";
      });
  },
});

export const { clearMessages } = postsSlice.actions;
export default postsSlice.reducer;

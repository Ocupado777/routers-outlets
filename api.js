const API_URL = 'https://jsonplaceholder.typicode.com'

async function fetchJson(path, resourceName) {
  const response = await fetch(`${API_URL}${path}`)

  if (!response.ok) {
    throw new Error(`Error al cargar ${resourceName} (${response.status})`)
  }

  return response.json()
}

export async function fetchPosts() {
  const response = await fetch(`${API_URL}/posts?_limit=10`)

  if (!response.ok) {
    throw new Error(`Error del servidor (${response.status})`)
  }

  const posts = await response.json()

  if (!Array.isArray(posts)) {
    throw new Error('La respuesta de publicaciones no tiene el formato esperado')
  }

  return posts
}

export async function fetchPostById(postId) {
  const post = await fetchJson(`/posts/${postId}`, 'la publicación')

  if (!post || typeof post !== 'object' || Array.isArray(post)) {
    throw new Error('La respuesta de la publicación no tiene el formato esperado')
  }

  return post
}

export async function fetchCommentsByPostId(postId) {
  const comments = await fetchJson(`/posts/${postId}/comments`, 'los comentarios')

  if (!Array.isArray(comments)) {
    throw new Error('La respuesta de comentarios no tiene el formato esperado')
  }

  return comments
}

export async function fetchUserById(userId) {
  const user = await fetchJson(`/users/${userId}`, 'el autor')

  if (!user || typeof user !== 'object' || Array.isArray(user)) {
    throw new Error('La respuesta del autor no tiene el formato esperado')
  }

  return user
}

import { useEffect, useState } from 'react'
import { Alert, Card, CardActionArea, CardContent, CircularProgress, Grid, Typography } from '@mui/material'
import { Link } from 'react-router'
import { fetchPosts } from '../../api.js'

export default function Inicio() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    fetchPosts()
      .then((data) => {
        if (active) setPosts(data)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return <CircularProgress aria-label="Cargando publicaciones" />
  }

  if (error) {
    return <Alert severity="error">No se pudieron cargar las publicaciones: {error}</Alert>
  }

  return (
    <>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Últimas Publicaciones
      </Typography>
      <Grid container spacing={2}>
        {posts.map((post) => (
          <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardActionArea component={Link} to={`/posts/${post.id}`} sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="overline">POST #{post.id}</Typography>
                  <Typography component="h2" variant="body1">
                    {post.title}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  )
}

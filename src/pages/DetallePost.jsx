import { useEffect, useState } from 'react'
import { Alert, Box, Button, CircularProgress, Tab, Tabs, Typography } from '@mui/material'
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router'
import { fetchPostById } from '../../api.js'

export default function DetallePost() {
  const { postId } = useParams()
  const { pathname } = useLocation()
  const [result, setResult] = useState({ postId: null, post: null, error: '' })

  useEffect(() => {
    let active = true

    fetchPostById(postId)
      .then((data) => {
        if (active) setResult({ postId, post: data, error: '' })
      })
      .catch((requestError) => {
        if (active) setResult({ postId, post: null, error: requestError.message })
      })

    return () => {
      active = false
    }
  }, [postId])

  if (result.postId !== postId) {
    return <CircularProgress aria-label="Cargando publicación" />
  }

  if (result.error) {
    return <Alert severity="error">No se pudo cargar la publicación: {result.error}</Alert>
  }

  const { post } = result
  const tabs = [
    { label: 'CONTENIDO', path: `/posts/${postId}`, end: true },
    { label: 'COMENTARIOS', path: `/posts/${postId}/comentarios` },
    { label: 'AUTOR', path: `/posts/${postId}/autor` },
  ]

  return (
    <Box>
      <Button component={Link} to="/" sx={{ mb: 1 }}>
        ← Volver
      </Button>
      <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
        {post.title}
      </Typography>
      <Tabs
        value={tabs.findIndex(({ path }) => pathname === path)}
        variant="fullWidth"
        aria-label="Secciones de la publicación"
        sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
      >
        {tabs.map(({ label, path, end }) => (
          <Tab
            key={path}
            label={label}
            component={NavLink}
            to={path}
            end={end}
            value={tabs.findIndex((tab) => tab.path === path)}
          />
        ))}
      </Tabs>
      <Outlet context={{ post }} />
    </Box>
  )
}

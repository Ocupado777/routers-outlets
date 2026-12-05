import { useEffect, useState } from 'react'
import { Alert, CircularProgress, Typography } from '@mui/material'
import { useOutletContext } from 'react-router'
import { fetchUserById } from '../../api.js'

export default function ContenidoPost() {
  const { post } = useOutletContext()
  const [result, setResult] = useState({ userId: null, author: null, error: '' })

  useEffect(() => {
    let active = true

    fetchUserById(post.userId)
      .then((data) => {
        if (active) setResult({ userId: post.userId, author: data, error: '' })
      })
      .catch((requestError) => {
        if (active) setResult({ userId: post.userId, author: null, error: requestError.message })
      })

    return () => {
      active = false
    }
  }, [post.userId])

  return (
    <div>
      <Typography sx={{ whiteSpace: 'pre-line', mb: 2 }}>{post.body}</Typography>
      {result.userId !== post.userId && <CircularProgress size={20} aria-label="Cargando autor" />}
      {result.userId === post.userId && result.error && (
        <Alert severity="error">No se pudo cargar el autor: {result.error}</Alert>
      )}
      {result.userId === post.userId && result.author && (
        <Typography variant="body2" color="text.secondary">
          Escrito por {result.author.name}
        </Typography>
      )}
    </div>
  )
}

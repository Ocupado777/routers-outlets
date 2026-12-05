import { useEffect, useState } from 'react'
import { Alert, Avatar, Box, CircularProgress, Stack, Typography } from '@mui/material'
import { useOutletContext } from 'react-router'
import { fetchUserById } from '../../api.js'

export default function AutorPost() {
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

  if (result.userId !== post.userId) {
    return <CircularProgress aria-label="Cargando autor" />
  }

  if (result.error) {
    return <Alert severity="error">No se pudo cargar el autor: {result.error}</Alert>
  }

  const { author } = result
  return (
    <Stack direction="row" spacing={2} sx={{ p: 2 }}>
      <Avatar sx={{ width: 56, height: 56, bgcolor: 'secondary.main' }}>
        {author.name.charAt(0)}
      </Avatar>
      <Box>
        <Typography variant="h6">{author.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          @{author.username} - {author.email}
        </Typography>
        <Typography variant="body2">{author.company.catchPhrase}</Typography>
        <Typography variant="caption" color="text.secondary">
          {author.address.city}
        </Typography>
      </Box>
    </Stack>
  )
}

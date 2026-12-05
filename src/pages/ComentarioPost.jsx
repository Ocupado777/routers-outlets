import { Fragment } from 'react'
import { useEffect, useState } from 'react'
import { Alert, CircularProgress, Divider, List, ListItem, ListItemText } from '@mui/material'
import { useOutletContext } from 'react-router'
import { fetchCommentsByPostId } from '../../api.js'

export default function ComentarioPost() {
  const { post } = useOutletContext()
  const [result, setResult] = useState({ postId: null, comments: [], error: '' })

  useEffect(() => {
    let active = true

    fetchCommentsByPostId(post.id)
      .then((data) => {
        if (active) setResult({ postId: post.id, comments: data, error: '' })
      })
      .catch((requestError) => {
        if (active) setResult({ postId: post.id, comments: [], error: requestError.message })
      })

    return () => {
      active = false
    }
  }, [post.id])

  if (result.postId !== post.id) {
    return <CircularProgress aria-label="Cargando comentarios" />
  }

  if (result.error) {
    return <Alert severity="error">No se pudieron cargar los comentarios: {result.error}</Alert>
  }

  if (result.comments.length === 0) {
    return <Alert severity="info">Esta publicación todavía no tiene comentarios.</Alert>
  }

  return (
    <List disablePadding>
      {result.comments.map((comment, index) => (
        <Fragment key={comment.id}>
          <ListItem alignItems="flex-start" disableGutters>
            <ListItemText
              primary={comment.name}
              secondary={`${comment.email} - ${comment.body}`}
              slotProps={{
                primary: { variant: 'body1' },
                secondary: { variant: 'body2', sx: { whiteSpace: 'pre-line' } },
              }}
            />
          </ListItem>
          {index < result.comments.length - 1 && <Divider component="li" />}
        </Fragment>
      ))}
    </List>
  )
}

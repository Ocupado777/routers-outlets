import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'

export default function NoEncontrada() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4" component="h1">
        Página no encontrada
      </Typography>
      <Typography>La página que buscas no existe.</Typography>
      <Button component={Link} to="/" variant="contained">
        Volver al inicio
      </Button>
    </Stack>
  )
}

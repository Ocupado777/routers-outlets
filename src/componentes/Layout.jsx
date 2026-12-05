import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { NavLink, Outlet } from 'react-router'

export default function Layout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            El blog
          </Typography>
          <Button
            component={NavLink}
            to="/"
            end
            sx={{ color: 'inherit', '&.active': { borderBottom: '2px solid white' } }}
          >
            Inicio
          </Button>
          <Button
            component={NavLink}
            to="/about"
            sx={{ color: 'inherit', '&.active': { borderBottom: '2px solid white' } }}
          >
            About
          </Button>
        </Toolbar>
      </AppBar>

      <Container
        component="main"
        maxWidth={false}
        sx={{
          flexGrow: 1,
          maxWidth: 760,
          py: 2,
          px: { xs: 2, sm: 0 },
          boxSizing: 'border-box',
        }}
      >
        <Outlet />
      </Container>

      <Box
        component="footer"
        sx={{
          minHeight: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.18))',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Propiedad de Abel Gómez
        </Typography>
      </Box>
    </Box>
  )
}

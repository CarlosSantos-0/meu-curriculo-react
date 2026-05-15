import styles from './curriculo.module.css';

// Quis fazer com Material UI pra testar.

import { 
  Container, Typography, Stack, Button, Box, Card, 
  CardContent, Avatar, Grid, CardMedia, CardActionArea,
  ThemeProvider, createTheme, CssBaseline 
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import GitHubIcon from '@mui/icons-material/GitHub'; 

import PapaDaWal from '../assets/image.png'


const darkElegantTheme = createTheme({
  palette: {
    mode: 'dark', 
    primary: {
      main: '#FF7043', 
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#B39DDB', 
    },
    background: {
      default: '#0A0A0A', 
      paper: '#171717',  
    },
    text: {
      primary: '#F3F4F6', 
      secondary: '#9CA3AF', 
    }
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
  }
});

function Curriculo() {
  return (
    <ThemeProvider theme={darkElegantTheme}>
      <CssBaseline /> 
      
      <Container maxWidth="md" className={styles.container}>
        
        <Stack spacing={2} className={styles.headerStack}>
          <Avatar 
            alt="Carlos Santos" 
            src="" 
            className={styles.avatar} 
          />
          
          <Typography variant="h3" fontWeight="bold" className={styles.nameGradient}>
            Carlos Santos
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Estudante de ADS no IFSP
          </Typography>
          
          <Stack direction="row" spacing={2} className={styles.contactButtons}>
            <Button variant="contained" color="primary" startIcon={<EmailIcon />} disableElevation>
              Email
            </Button>
            <Button variant="outlined" color="secondary" startIcon={<GitHubIcon />}>
              GitHub
            </Button>
          </Stack>
        </Stack>

        <Box className={styles.section}>
          <Typography variant="h5" fontWeight="bold" gutterBottom className={styles.sectionTitle}>
            Sobre Mim
          </Typography>
          <Typography variant="body1" color="text.secondary" className={styles.sectionText}>
            Nascido em Bragança Paulista, tenho 19 anos.
            Sou estudante de Análise e Desenvolvimento de Sistemas no IFSP.
          </Typography>
        </Box>

        <Box className={styles.section}>
          <Typography variant="h5" fontWeight="bold" gutterBottom className={styles.sectionTitle}>
            Projetos e Portfólio
          </Typography>
          
          <Grid container spacing={4} justifyContent="center" className={styles.projectsGrid}>
            <Grid item xs={12} sm={6}>
              <Card elevation={0} className={styles.projectCard}>
                <CardActionArea 
                  component="a" 
                  href="https://github.com/CarlosSantos-0/PapadaWal" 
                  target="_blank"
                  className={styles.cardActionArea}
                >
                  <CardMedia
                    component="img"
                    height="160"
                    image= {PapaDaWal} 
                    alt="Print da tela do Site Papa da Wal"
                    className={styles.cardMedia}
                  />
                  
                  <CardContent className={styles.cardContent}>
                    <Typography gutterBottom variant="h5" component="div" fontWeight="bold">
                      Site Papa da Wal
                    </Typography>
                    
                    <Typography variant="subtitle2" color="secondary.main" className={styles.projectSubtitle}>
                      Desenvolvido em React
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Um projeto front-end construído para expor produtos e gerenciar o catálogo da loja Papa da Wal.
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          </Grid>
        </Box>
        
      </Container>
    </ThemeProvider>
  );
}

export default Curriculo;
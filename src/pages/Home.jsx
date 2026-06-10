import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  IconButton,
} from '@mui/material';
import Swal from 'sweetalert2';

function Home() {
  const [mode, setMode] = useState('menu');
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [curso, setCurso] = useState('integrado');
  const [periodo, setPeriodo] = useState('1');
  const [recuperaMatricula, setRecuperaMatricula] = useState('');
  const [darkMode, setDarkMode] = useState(
    document.body.classList.contains('dark')
  );
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.body.classList.contains('dark'));
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const handleLogin = () => {
    if (matricula === '20252025' && senha === '12345') {
      navigate('/Atividades');
      return;
    }

    Swal.fire({
      title: 'Credenciais incorretas',
      text: 'Verifique a matricula e a senha e tente novamente.',
      icon: 'error',
      confirmButtonColor: '#ee6c2d',
    });
  };

  const handleRegister = () => {
    if (!matricula || !email || !telefone) {
      Swal.fire({
        title: 'Dados incompletos',
        text: 'Informe matricula, e-mail e telefone para continuar.',
        icon: 'warning',
        confirmButtonColor: '#ee6c2d',
      });
      return;
    }

    Swal.fire({
      title: 'Cadastro enviado',
      text: `Confirmacao enviada para ${email}. Verifique seu Gmail.`,
      icon: 'success',
      confirmButtonColor: '#ee6c2d',
    }).then(() => {
      setMode('menu');
      setMatricula('');
      setSenha('');
      setEmail('');
      setTelefone('');
      setCurso('integrado');
      setPeriodo('1');
    });
  };

  const handleForgot = () => {
    if (!recuperaMatricula) {
      Swal.fire({
        title: 'Informe a matricula',
        text: 'Digite a matricula para receber o codigo de recuperacao.',
        icon: 'warning',
        confirmButtonColor: '#ee6c2d',
      });
      return;
    }

    Swal.fire({
      title: 'Codigo enviado',
      text: 'Um codigo de recuperacao foi enviado ao e-mail cadastrado.',
      icon: 'success',
      confirmButtonColor: '#ee6c2d',
    }).then(() => {
      setMode('menu');
      setRecuperaMatricula('');
    });
  };

  const renderMenu = () => (
    <Stack spacing={3}>
      <Typography sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a' }}>
        Use matricula <strong>20252025</strong> e senha <strong>12345</strong> para acessar o AVA.
      </Typography>

      <Button
        variant="contained"
        onClick={() => setMode('login')}
        sx={{
          backgroundColor: '#ee6c2d',
          color: '#fff',
          py: 1.8,
          fontWeight: 700,
          textTransform: 'none',
          '&:hover': { backgroundColor: '#d85a1f' },
        }}
      >
        Entrar
      </Button>

      <Button
        variant="outlined"
        onClick={() => setMode('register')}
        sx={{
          borderColor: darkMode ? '#ee6c2d' : '#d85a1f',
          color: darkMode ? '#ee6c2d' : '#d85a1f',
          py: 1.8,
          fontWeight: 700,
          textTransform: 'none',
          '&:hover': { backgroundColor: 'rgba(238,108,45,0.08)' },
        }}
      >
        Cadastrar
      </Button>

      <Button
        variant="text"
        onClick={() => setMode('forgot')}
        sx={{
          color: darkMode ? '#d8b09a' : '#6b4a3a',
          textTransform: 'none',
          fontSize: '14px',
          '&:hover': { color: darkMode ? '#fff4eb' : '#2d1b12' },
        }}
      >
        Esqueceu a senha?
      </Button>
    </Stack>
  );

  const renderLoginForm = () => (
    <Stack spacing={3}>
      <TextField
        label="Matricula"
        value={matricula}
        onChange={(e) => setMatricula(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
      />
      <TextField
        label="Senha"
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff',  }}
      />
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          onClick={handleLogin}
          sx={{
            backgroundColor: '#ee6c2d',
            color: '#fff',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: '#d85a1f' },
          }}
        >
          Acessar
        </Button>
        <Button
          variant="outlined"
          onClick={() => setMode('menu')}
          sx={{
            borderColor: darkMode ? '#ee6c2d' : '#d85a1f',
            color: darkMode ? '#ee6c2d' : '#d85a1f',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: 'rgba(238,108,45,0.08)' },
          }}
        >
          Voltar
        </Button>
      </Stack>
    </Stack>
  );

  const renderRegisterForm = () => (
    <Stack spacing={3}>
      <TextField
        label="Matricula"
        value={matricula}
        onChange={(e) => setMatricula(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
      />
      <TextField
        label="Gmail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
      />
      <TextField
        label="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
      />
      <FormControl fullWidth sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}>
        <InputLabel sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a' }}>Tipo de curso</InputLabel>
        <Select
          value={curso}
          label="Tipo de curso"
          onChange={(e) => setCurso(e.target.value)}
          sx={{ color: darkMode ? '#fff' : '#000' }}
        >
          <MenuItem value="integrado">Integrado</MenuItem>
          <MenuItem value="subsequente">Subsequente</MenuItem>
          <MenuItem value="graduacao">Graduacao</MenuItem>
        </Select>
      </FormControl>
      <FormControl fullWidth sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}>
        <InputLabel sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a' }}>Periodo</InputLabel>
        <Select
          value={periodo}
          label="Periodo"
          onChange={(e) => setPeriodo(e.target.value)}
          sx={{ color: darkMode ? '#fff' : '#000' }}
        >
          <MenuItem value="1">1o periodo</MenuItem>
          <MenuItem value="2">2o periodo</MenuItem>
          <MenuItem value="3">3o periodo</MenuItem>
          <MenuItem value="4">4o periodo</MenuItem>
          <MenuItem value="5">5o periodo</MenuItem>
          <MenuItem value="6">6o periodo</MenuItem>
        </Select>
      </FormControl>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          onClick={handleRegister}
          sx={{
            backgroundColor: '#ee6c2d',
            color: '#fff',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: '#d85a1f' },
          }}
        >
          Enviar cadastro
        </Button>
        <Button
          variant="outlined"
          onClick={() => setMode('menu')}
          sx={{
            borderColor: darkMode ? '#ee6c2d' : '#d85a1f',
            color: darkMode ? '#ee6c2d' : '#d85a1f',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: 'rgba(238,108,45,0.08)' },
          }}
        >
          Voltar
        </Button>
      </Stack>
    </Stack>
  );

  const renderForgotForm = () => (
    <Stack spacing={3}>
      <TextField
        label="Matricula"
        value={recuperaMatricula}
        onChange={(e) => setRecuperaMatricula(e.target.value)}
        variant="outlined"
        fullWidth
        InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
        sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
      />
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          onClick={handleForgot}
          sx={{
            backgroundColor: '#ee6c2d',
            color: '#fff',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: '#d85a1f' },
          }}
        >
          Enviar codigo
        </Button>
        <Button
          variant="outlined"
          onClick={() => setMode('menu')}
          sx={{
            borderColor: darkMode ? '#ee6c2d' : '#d85a1f',
            color: darkMode ? '#ee6c2d' : '#d85a1f',
            py: 1.8,
            fontWeight: 700,
            textTransform: 'none',
            '&:hover': { backgroundColor: 'rgba(238,108,45,0.08)' },
          }}
        >
          Voltar
        </Button>
      </Stack>
    </Stack>
  );

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: 'calc(100vh - 88px)',
        backgroundColor: darkMode ? '#241710' : '#fff8f3',
        color: darkMode ? '#fff4eb' : '#2d1b12',
        px: { xs: 3, sm: 4, md: 8, lg: 12 },
        py: { xs: 14, md: 16 },
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
     
      <Box
        sx={{
          width: '100%',
          maxWidth: 920,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 5,
          alignItems: 'center',
        }}
      >
          <Box>
            <Chip
              label="● AVA DIGITAL"
              sx={{
                color: darkMode ? '#ee6c2d' : '#d85a1f',
                border: '1px solid',
                borderColor: darkMode ? 'rgba(238,108,45,0.4)' : 'rgba(216,90,31,0.4)',
                background: darkMode ? 'rgba(238,108,45,0.10)' : 'rgba(238,108,45,0.08)',
                letterSpacing: '2px',
                fontWeight: 900,
                mb: 4,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontSize: 'clamp(2.7rem, 6vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1,
                color: darkMode ? '#fff4eb' : '#2d1b12',
                mb: 3,
              }}
            >
              Aprender pode ser <br />
               simples. <br />
               E bonito.
            </Typography>

            <Typography
              sx={{
                color: darkMode ? '#d8b09a' : '#6b4a3a',
                fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                maxWidth: 520,
                lineHeight: 1.8,
                fontWeight: 700,
              }}
            >
              Conteudos, atividades e experiencias com visual moderno para o estudante.
            </Typography>
          </Box>

          <Box
            sx={{
              borderRadius: 4,
              p: { xs: 3.5, md: 4.5 },
              bgcolor: darkMode ? '#241710' : '#fff8f3',
              border: darkMode ? '1px solid #5a3929' : '1px solid #f0d5c5',
              boxShadow: darkMode ? '0 20px 60px rgba(0,0,0,0.25)' : '0 20px 60px rgba(0,0,0,0.08)',
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: darkMode ? '#fff4eb' : '#2d1b12',
                mb: 1,
              }}
            >
              Acesse o AVA
            </Typography>
            <Typography
              sx={{
                color: darkMode ? '#d8b09a' : '#6b4a3a',
                mb: 4,
                lineHeight: 1.7,
              }}
            >
              Use matricula e senha para entrar ou escolha cadastrar e recuperar senha.
            </Typography>

            {mode === 'menu' && renderMenu()}
            {mode === 'login' && renderLoginForm()}
            {mode === 'register' && renderRegisterForm()}
            {mode === 'forgot' && renderForgotForm()}
          </Box>
        </Box>
      </Box>
  );
}

export default Home;

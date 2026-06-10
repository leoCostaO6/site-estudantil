import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Grid,
  CardActions,
} from '@mui/material';
import { Mail, VideoCall, BookOpen, AssignmentTurnedIn, Person } from '@mui/icons-material';

function Login({ darkMode }) {
  const [mode, setMode] = useState('menu');
  const [matricula, setMatricula] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [curso, setCurso] = useState('integrado');
  const [periodo, setPeriodo] = useState('1');
  const [recuperaMatricula, setRecuperaMatricula] = useState('');
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Se veio com state de login bem-sucedido
  if (location.state?.logado && !usuarioLogado) {
    setUsuarioLogado(location.state.matricula);
    setMode('dashboard');
  }

  const handleRegisterSubmit = () => {
    if (!matricula || !email || !telefone) {
      Swal.fire({
        title: 'Preencha os dados',
        text: 'Informe matrícula, e-mail e telefone para continuar.',
        icon: 'warning',
        confirmButtonColor: '#ee6c2d',
      });
      return;
    }

    Swal.fire({
      title: 'Cadastro enviado',
      text: `Link de confirmação enviado para ${email}. Verifique seu Gmail.`,
      icon: 'success',
      confirmButtonColor: '#ee6c2d',
    }).then(() => {
      setMode('menu');
      setMatricula('');
      setEmail('');
      setTelefone('');
      setCurso('integrado');
      setPeriodo('1');
    });
  };

  const handleForgotSubmit = () => {
    const VALID_MATRICULA = '20252025';
    if (!recuperaMatricula) {
      Swal.fire({
        title: 'Informe a matrícula',
        text: 'Digite a matrícula para receber o código.',
        icon: 'warning',
        confirmButtonColor: '#ee6c2d',
      });
      return;
    }

    if (recuperaMatricula === VALID_MATRICULA) {
      Swal.fire({
        title: 'Código enviado',
        text: 'Foi enviado um código de recuperação para o email cadastrado.',
        icon: 'success',
        confirmButtonColor: '#ee6c2d',
      }).then(() => setMode('menu'));
      return;
    }

    Swal.fire({
      title: 'Matrícula não encontrada',
      text: 'Não encontramos essa matrícula. Verifique e tente novamente.',
      icon: 'error',
      confirmButtonColor: '#ee6c2d',
    });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: darkMode ? '#241710' : '#fff8f3',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 2,
        py: 6,
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 540,
          borderRadius: 4,
          backgroundColor: darkMode ? '#312019' : '#ffffff',
          boxShadow: darkMode ? '0 20px 60px rgba(0,0,0,0.4)' : '0 20px 60px rgba(0,0,0,0.08)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 3, color: darkMode ? '#fff4eb' : '#2d1b12' }}>
            {mode === 'menu' && 'Acesso ao AVA'}
            {mode === 'register' && 'Cadastro de estudante'}
            {mode === 'forgot' && 'Recuperar senha'}
            {mode === 'dashboard' && 'Bem-vindo ao AVA'}
          </Typography>

          {mode === 'menu' && (
            <Stack spacing={2}>
              <Typography variant="body1" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', lineHeight: 1.8 }}>
                Bem-vindo à tela de acesso ao AVA. Escolha uma das opções abaixo.
              </Typography>
              <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', lineHeight: 1.8 }}>
                Para entrar, use matrícula <strong>20252025</strong> e senha <strong>12345</strong>.
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate('/LoginForm')}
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
              <Button
                variant="text"
                onClick={() => navigate('/')}
                sx={{
                  color: darkMode ? '#d8b09a' : '#6b4a3a',
                  textTransform: 'none',
                  fontSize: '14px',
                  '&:hover': { color: darkMode ? '#fff4eb' : '#2d1b12' },
                }}
              >
                Voltar para a Home
              </Button>
            </Stack>
          )}

          {mode === 'register' && (
            <Stack spacing={2}>
              <TextField
                label="Matrícula"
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
                  <MenuItem value="graduacao">Graduação</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}>
                <InputLabel sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a' }}>Período</InputLabel>
                <Select
                  value={periodo}
                  label="Período"
                  onChange={(e) => setPeriodo(e.target.value)}
                  sx={{ color: darkMode ? '#fff' : '#000' }}
                >
                  <MenuItem value="1">1º período</MenuItem>
                  <MenuItem value="2">2º período</MenuItem>
                  <MenuItem value="3">3º período</MenuItem>
                  <MenuItem value="4">4º período</MenuItem>
                  <MenuItem value="5">5º período</MenuItem>
                  <MenuItem value="6">6º período</MenuItem>
                </Select>
              </FormControl>
              <Button
                variant="contained"
                onClick={handleRegisterSubmit}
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
                variant="text"
                onClick={() => setMode('menu')}
                sx={{
                  color: darkMode ? '#d8b09a' : '#6b4a3a',
                  textTransform: 'none',
                  fontSize: '14px',
                  '&:hover': { color: darkMode ? '#fff4eb' : '#2d1b12' },
                }}
              >
                Voltar ao menu
              </Button>
            </Stack>
          )}

          {mode === 'forgot' && (
            <Stack spacing={2}>
              <TextField
                label="Matrícula"
                value={recuperaMatricula}
                onChange={(e) => setRecuperaMatricula(e.target.value)}
                variant="outlined"
                fullWidth
                InputLabelProps={{ style: { color: darkMode ? '#d8b09a' : '#6b4a3a' } }}
                sx={{ backgroundColor: darkMode ? '#241710' : '#fff' }}
              />
              <Button
                variant="contained"
                onClick={handleForgotSubmit}
                sx={{
                  backgroundColor: '#ee6c2d',
                  color: '#fff',
                  py: 1.8,
                  fontWeight: 700,
                  textTransform: 'none',
                  '&:hover': { backgroundColor: '#d85a1f' },
                }}
              >
                Enviar código
              </Button>
              <Button
                variant="text"
                onClick={() => setMode('menu')}
                sx={{
                  color: darkMode ? '#d8b09a' : '#6b4a3a',
                  textTransform: 'none',
                  fontSize: '14px',
                  '&:hover': { color: darkMode ? '#fff4eb' : '#2d1b12' },
                }}
              >
                Voltar ao menu
              </Button>
            </Stack>
          )}

          {mode === 'dashboard' && usuarioLogado && (
            <Box>
              <Typography variant="body1" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', lineHeight: 1.8, mb: 3 }}>
                Bem-vindo, matrícula <strong>{usuarioLogado}</strong>! 👋
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                {/* Card: Sala de Reuniões */}
                <Grid item xs={12} sm={6}>
                  <Card
                    sx={{
                      backgroundColor: darkMode ? '#241710' : '#fff',
                      boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      border: `2px solid ${darkMode ? '#ee6c2d' : '#ffd9c0'}`,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <VideoCall sx={{ color: '#ee6c2d', fontSize: 28 }} />
                        <Typography variant="h6" sx={{ color: darkMode ? '#fff4eb' : '#2d1b12', fontWeight: 700 }}>
                          Reuniões
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', mb: 2 }}>
                        Acesse as salas de reuniões e videoconferências com seus professores e colegas.
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => Swal.fire({
                          title: 'Sala de Reuniões',
                          text: 'Nenhuma reunião agendada no momento.',
                          icon: 'info',
                          confirmButtonColor: '#ee6c2d',
                        })}
                        sx={{ color: '#ee6c2d', fontWeight: 600 }}
                      >
                        Acessar
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>

                {/* Card: Atividades */}
                <Grid item xs={12} sm={6}>
                  <Card
                    sx={{
                      backgroundColor: darkMode ? '#241710' : '#fff',
                      boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      border: `2px solid ${darkMode ? '#ee6c2d' : '#ffd9c0'}`,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <AssignmentTurnedIn sx={{ color: '#ee6c2d', fontSize: 28 }} />
                        <Typography variant="h6" sx={{ color: darkMode ? '#fff4eb' : '#2d1b12', fontWeight: 700 }}>
                          Atividades
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', mb: 2 }}>
                        Visualize e envie suas atividades, tarefas e projetos do curso.
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => navigate('/Atividades')}
                        sx={{ color: '#ee6c2d', fontWeight: 600 }}
                      >
                        Ver Tudo
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>

                {/* Card: Materiais de Estudo */}
                <Grid item xs={12} sm={6}>
                  <Card
                    sx={{
                      backgroundColor: darkMode ? '#241710' : '#fff',
                      boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      border: `2px solid ${darkMode ? '#ee6c2d' : '#ffd9c0'}`,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <BookOpen sx={{ color: '#ee6c2d', fontSize: 28 }} />
                        <Typography variant="h6" sx={{ color: darkMode ? '#fff4eb' : '#2d1b12', fontWeight: 700 }}>
                          Materiais
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', mb: 2 }}>
                        Acesse apostilas, slides e recursos de estudo disponibilizados.
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => Swal.fire({
                          title: 'Materiais de Estudo',
                          text: '5 materiais disponíveis para download.',
                          icon: 'info',
                          confirmButtonColor: '#ee6c2d',
                        })}
                        sx={{ color: '#ee6c2d', fontWeight: 600 }}
                      >
                        Acessar
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>

                {/* Card: Notas e Conceitos */}
                <Grid item xs={12} sm={6}>
                  <Card
                    sx={{
                      backgroundColor: darkMode ? '#241710' : '#fff',
                      boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      border: `2px solid ${darkMode ? '#ee6c2d' : '#ffd9c0'}`,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Mail sx={{ color: '#ee6c2d', fontSize: 28 }} />
                        <Typography variant="h6" sx={{ color: darkMode ? '#fff4eb' : '#2d1b12', fontWeight: 700 }}>
                          Notas
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', mb: 2 }}>
                        Consulte suas notas, conceitos e desempenho acadêmico.
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => Swal.fire({
                          title: 'Minhas Notas',
                          html: '<p>Semestre atual</p><p>Média: 8.5</p>',
                          icon: 'info',
                          confirmButtonColor: '#ee6c2d',
                        })}
                        sx={{ color: '#ee6c2d', fontWeight: 600 }}
                      >
                        Consultar
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>

                {/* Card: Perfil */}
                <Grid item xs={12} sm={6}>
                  <Card
                    sx={{
                      backgroundColor: darkMode ? '#241710' : '#fff',
                      boxShadow: darkMode ? '0 8px 24px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.08)',
                      borderRadius: 2,
                      border: `2px solid ${darkMode ? '#ee6c2d' : '#ffd9c0'}`,
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Person sx={{ color: '#ee6c2d', fontSize: 28 }} />
                        <Typography variant="h6" sx={{ color: darkMode ? '#fff4eb' : '#2d1b12', fontWeight: 700 }}>
                          Perfil
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: darkMode ? '#d8b09a' : '#6b4a3a', mb: 2 }}>
                        Gerencie seus dados pessoais e preferências da conta.
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        size="small"
                        onClick={() => Swal.fire({
                          title: 'Meu Perfil',
                          html: `<p><strong>Matrícula:</strong> ${usuarioLogado}</p><p><strong>Curso:</strong> Integrado</p>`,
                          icon: 'info',
                          confirmButtonColor: '#ee6c2d',
                        })}
                        sx={{ color: '#ee6c2d', fontWeight: 600 }}
                      >
                        Ver Detalhes
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              </Grid>

              {/* Botão Sair */}
              <Button
                variant="text"
                onClick={() => {
                  setMode('menu');
                  setUsuarioLogado(null);
                  setMatricula('');
                }}
                fullWidth
                sx={{
                  color: darkMode ? '#d8b09a' : '#6b4a3a',
                  textTransform: 'none',
                  fontSize: '14px',
                  '&:hover': { color: darkMode ? '#fff4eb' : '#2d1b12' },
                  mt: 2,
                }}
              >
                Sair
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;

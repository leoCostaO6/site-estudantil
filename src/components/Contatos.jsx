import { Box, Typography, Stack, Paper, } from "@mui/material";
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

function Contatos() {

    const openWhatsapp = () => {
        const link = "https://wa.me/5597984274012";
        window.open(link, '_blank');
    }



    return (
        <>
            <Box>
                <Typography variant="h5" mb={2}
                    sx={{
                        marginBottom: 2,
                    }}>
                    Entre em contato por:
                </Typography>
                <Stack spacing={2}>
                    <Paper sx={{
                        p: 1,
                        cursor: 'pointer',
                        transition: 'all 0.4s ease',
                        '&:hover': {
                            transform: 'translateY(-4px) translateX(-4px)',
                            boxShadow: 8
                        },
                    }}>
                        <Typography variant="body1">
                            Telefone
                        </Typography>
                        <Typography variant="body2">
                            (97) 98427-4012
                        </Typography>
                    </Paper>

                    <Paper onClick={(openWhatsapp)}
                        sx={{
                            p: 1,
                            cursor: 'pointer',
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) translateX(-4px)',
                                boxShadow: 8
                            },
                        }}>
                        <Typography variant="body1">
                            Whatsapp
                        </Typography>
                        <Typography variant="body2">
                            (97) 98427-4012
                        </Typography>
                    </Paper>


                    <Paper sx={{
                        p: 1,
                        cursor: 'pointer',
                        transition: 'all 0.4s ease',
                        '&:hover': {
                            transform: 'translateY(-4px) translateX(-4px)',
                            boxShadow: 8
                        },
                    }}>
                        <Typography variant="body1">
                            E-mail
                        </Typography>
                        <Typography variant="body2">
                            iarleylacerda14@gmail.com
                        </Typography>
                    </Paper>

                    <Paper 
                        sx={{
                           p: 1,
                           cursor: 'pointer',
                           transition: 'all 0.4s ease',
                           '&:hover': {
                              transform: 'translateY(-4px) translateX(-4px)',
                              boxShadow: 8
                           },
                        }}
                         onClick={(() => window.open('https://www.google.com/maps/place/IFRO+Campus+Porto+Velho+-+Calama/@-8.7449525,-63.8741281,17z/data=!3m1!4b1!4m6!3m5!1s0x9232435337d6c39d:0x85d0b1b9bf63f137!8m2!3d-8.7449578!4d-63.8715532!16s%2Fg%2F11b77jsvk6?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D', '_blank'))}
                    >
                        <Typography variant="body1">
                            Localização
                        </Typography>

                        <Typography variant="body2">
                            Av. Calama, 4985 - Flodoaldo Pontes Pinto, Porto Velho - RO, 76820-441
                        </Typography>
                    </Paper>
                </Stack>
                <Box sx={{
                    marginTop: 2,
                }}
                >
                    <Typography variant="h6">
                        siga nas redes sociais
                    </Typography>

                    <Box sx={{
                        display: 'flex',
                        gap: 1,
                        marginTop: 1,
                    }}>

                        <InstagramIcon sx={{
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) ',
                            },
                        }}
                            onClick={(() => window.open('https://www.instagram.com/dev_bobzin', '_blank'))}
                        />

                        <XIcon sx={{
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) ',
                            },
                        }}
                        onClick={(() => window.open('https://x.com/Marley_bob69', '_blank'))}
                        />

                        <FacebookIcon sx={{
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) ',
                            },
                        }}
                        onclick={(() => window.open('https://www.facebook.com/share/17rgJia22e/', '_blank'))}
                        />

                        <LinkedInIcon sx={{
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) ',
                            },
                        }}
                        onClick={(() => window.open('https://www.linkedin.com/in/iarlem-lacerda-085b61317', '_blank'))}
                        />

                        <GitHubIcon sx={{
                            cursor: 'pointer',
                            borderRadius: 2,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                                transform: 'translateY(-4px) ',
                            },
                        }}
                        onClick={(() => window.open('https://github.com/iarlem8', '_blank'))}
                        />
                    </Box>
                </Box>
            </Box>
        </>
    );
}
export default Contatos;
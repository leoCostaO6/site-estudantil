import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import HourglassBottomOutlinedIcon from "@mui/icons-material/HourglassBottomOutlined";
import SchoolIcon from "@mui/icons-material/School";
import ListAltIcon from "@mui/icons-material/ListAlt";
import BarChartIcon from "@mui/icons-material/BarChart";

const COLORS = {
   orange: "#E87722",
   orangeDark: "#c45e0a",
   orangeLight: "#f59a4f",
};

function initials(name) {
   return name
      .trim()
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
}

function calcMedia(grades) {
   const filled = grades
      .map((g) => (typeof g === 'string' ? g.replace(',', '.').trim() : g))
      .filter((g) => g !== '' && !isNaN(Number(g)));
   if (filled.length < 4) return null;
   return filled.reduce((acc, g) => acc + Number(g), 0) / 4;
}

function ResultChip({ media }) {
   if (media === null)
      return (
         <Chip
            icon={<HourglassBottomOutlinedIcon />}
            label="Aguardando notas"
            size="small"
            sx={{ bgcolor: "#333", color:'#ffff' }}
         />
      );
   if (media >= 6)
      return (
         <Chip
            icon={<CheckCircleOutlinedIcon />}
            label="Aprovado"
            size="small"
            sx={{ bgcolor: "#1f3822", color: "#4caf50" }}
         />
      );
   return (
      <Chip
         icon={<CancelOutlinedIcon />}
         label="Reprovado"
         size="small"
         sx={{ bgcolor: "#3f2424", color: "#f44336" }}
      />
   );
}

function StudentCard({ student, onRemove, onGradeChange }) {
   const media = calcMedia(student.grades);

   return (
      <Paper
         elevation={0}
         sx={{
            bgcolor: "var(--bg)",
            borderRadius: 3,
            p: 2,
            mb: 2,
            border: "1px solid var(--border)",
         }}
      >
         <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <Box display="flex" alignItems="center" gap={1.5}>
               <Avatar sx={{ bgcolor: COLORS.orangeDark, width: 36, height: 36, fontSize: 14 }}>
                  {initials(student.name)}
               </Avatar>
               <Typography fontWeight={500}
                  sx={{ color: "var(--text)" }}>
                  {student.name}
               </Typography>
            </Box>
            <IconButton
               size="small"
               onClick={onRemove}
               sx={{ color: COLORS.textSecondary, "&:hover": { color: "#f44336" } }}
            >
               <DeleteIcon fontSize="small" sx={{color: "var(--text)"}} />
            </IconButton>
         </Box>

         <Grid container spacing={1.5} mb={2}>
            {[0, 1, 2, 3].map((i) => (
               <Grid item xs={6} sm={3} key={i}>
                  <TextField
                     label={`${i + 1}º Bimestre`}
                     type="number"
                     inputMode="decimal"
                     size="small"
                     inputProps={{ min: 0, max: 10, step: 0.1 }}
                     value={student.grades[i]}
                     onChange={(e) => onGradeChange(i, e.target.value)}
                     fullWidth
                     sx={{
                        "& .MuiOutlinedInput-root": {
                           backgroundColor: "var(--bg)",
                           "& fieldset": {
                              borderColor: "var(--border)",
                           },
                           "& .MuiInputBase-input": {
   color: "var(--text)",
},
                           "&:hover fieldset": { borderColor: COLORS.orange },
                           "&.Mui-focused fieldset": { borderColor: COLORS.orange },
                        },
                        "& .MuiInputLabel-root": { color:"var(--text)" },
                        "& .MuiInputLabel-root.Mui-focused": { color: COLORS.orange },
                     }}
                  />
               </Grid>
            ))}
         </Grid>

         <Divider
            sx={{
               borderColor: "var(--border)",
               mb: 1.5,
            }}
         />
         <Box display="flex" alignItems="center" justifyContent="space-between">
            <Typography 
               fontSize={13}
               sx={{
                  color: "var(--text)"
               }}
            
            >
               Média:{" "}
               <Typography component="span" fontWeight={600} color="#fff" fontSize={15}>
                  {media !== null ? media.toFixed(2) : "—"}
               </Typography>
            </Typography>
            <ResultChip media={media} />
         </Box>
      </Paper>
   );
}

function ResumoTab({ students }) {
   const completos = students.filter((s) => calcMedia(s.grades) !== null);
   const aprovados = completos.filter((s) => calcMedia(s.grades) >= 6).length;
   const reprovados = completos.filter((s) => calcMedia(s.grades) < 6).length;

   const summaryCards = [
      { label: "Total de alunos", value: students.length, color: "var" },
      { label: "Aprovados", value: aprovados, color: "#4caf50" },
      { label: "Reprovados", value: reprovados, color: "#f44336" },
   ];

   return (
      <Box>
         <Grid container spacing={2} mb={3}>
            {summaryCards.map((c) => (
               <Grid item xs={4} key={c.label}>
                  <Paper
                     elevation={0}
                     sx={{
                        bgcolor: "var(--bg)",
                        color: "var(--text)",
                        borderRadius: 3,
                        p: 2,
                        textAlign: "center",
                        border: "1px solid var(--border)"
                     }}
                  >
                     <Typography fontSize={28} fontWeight={600} color={c.color}>
                        {c.value}
                     </Typography>
                     <Typography fontSize={12} color={COLORS.textSecondary}>
                        {c.label}
                     </Typography>
                  </Paper>
               </Grid>
            ))}
         </Grid>

         {students.length === 0 ? (
            <Box textAlign="center" py={5}>
               <BarChartIcon sx={{ fontSize: 48, color: "#444", mb: 1 }} />
               <Typography color={COLORS.textSecondary} fontSize={14}>
                  Adicione alunos na aba de atividades para ver o resumo aqui.
               </Typography>
            </Box>
         ) : (
            students.map((s) => {
               const m = calcMedia(s.grades);
               return (
                  <Box
                     key={s.id}
                     display="flex"
                     alignItems="center"
                     justifyContent="space-between"
                     py={1.2}
                     sx={{ borderBottom: "1px solid var(--border)", }}
                  >
                     <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar sx={{ bgcolor: COLORS.orangeDark, width: 32, height: 32, fontSize: 12 }}>
                           {initials(s.name)}
                        </Avatar>
                        <Typography fontSize={14} color="#fff">
                           {s.name}
                        </Typography>
                     </Box>
                     <Box display="flex" alignItems="center" gap={2}>
                        <Typography fontSize={13} color={COLORS.textSecondary}>
                           Média:{" "}
                           <Typography component="span" fontWeight={600} color="#fff" fontSize={14}>
                              {m !== null ? m.toFixed(2) : "—"}
                           </Typography>
                        </Typography>
                        <ResultChip media={m} />
                     </Box>
                  </Box>
               );
            })
         )}
      </Box>
   );
}



export default function Atividades() {
   const [activeTab, setActiveTab] = useState(0);
   const [students, setStudents] = useState([]);
   const [newName, setNewName] = useState("");
   const [nextId, setNextId] = useState(1);

   function addStudent() {
      const name = newName.trim();
      if (!name) return;
      setStudents((prev) => [...prev, { id: nextId, name, grades: ["", "", "", ""] }]);
      setNextId((n) => n + 1);
      setNewName("");
   }

   function removeStudent(id) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
   }

   function updateGrade(id, bimIndex, value) {
      let v = typeof value === 'string' ? value.replace(',', '.').trim() : value;

      if (typeof v === 'string' && v !== "") {
         const numeric = Number(v);
         if (!Number.isNaN(numeric)) {
            if (numeric > 10) v = "10";
            else if (numeric < 0) v = "0";
         }
      }

      setStudents((prev) =>
         prev.map((s) => {
            if (s.id !== id) return s;
            const newGrades = [...s.grades];
            newGrades[bimIndex] = v;
            return { ...s, grades: newGrades };
         })
      );
   }

   return (
      <Box
         sx={{
            backgroundColor: "var(--bg)",
            color: "var(--text)",
            minHeight: "100vh",
            py: 4,
         }}
      >
         <Container maxWidth="md">
            <Box display="flex" alignItems="center" gap={1.5} mb={3}>
               <SchoolIcon sx={{ color: COLORS.orange, fontSize: 32 }} />
               <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                     marginTop: 3,
                     color: "var(--text)"
                  }}
               >
                  Atividades — Notas dos Alunos
               </Typography>
            </Box>

            <Tabs
               value={activeTab}
               onChange={(_, v) => setActiveTab(v)}
               sx={{
                  mb: 3,
                  borderBottom: "1px solid #333",
                  "& .MuiTab-root": { color: "var(--text)", opacity: 0.7 },
                  "& .Mui-selected": { color: `${COLORS.orange} !important` },
                  "& .MuiTabs-indicator": { bgcolor: COLORS.orange },
               }}
            >
               <Tab icon={<ListAltIcon />} iconPosition="start" label="Atividades" />
               <Tab icon={<BarChartIcon />} iconPosition="start" label="Resumo" />
            </Tabs>

            {activeTab === 0 && (
               <Box>
                  <Box display="flex" gap={1.5} mb={3} alignItems="center">
                     <TextField
                        placeholder="Nome do aluno..."
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addStudent()}
                        size="small"
                        fullWidth
                        sx={{
                           "& .MuiOutlinedInput-root": {
                              backgroundColor: "var(--bg)",
                              color: "var(--text)",

                              "& fieldset": {
                                 borderColor: "var(--border)",
                              },
                              "&:hover fieldset": { borderColor: COLORS.orange },
                              "&.Mui-focused fieldset": { borderColor: COLORS.orange },
                           },
                           "& input::placeholder": { color: COLORS.textSecondary, opacity: 1 },
                        }}
                     />
                     <Button
                        variant="contained"
                        startIcon={<PersonAddAlt1Icon />}
                        onClick={addStudent}
                        sx={{
                           marginTop: 1,
                           marginBottom: 1,
                           bgcolor: COLORS.orange,
                           color: "#fff",
                           fontWeight: 600,
                           whiteSpace: "nowrap",
                           textTransform: "none",
                           borderRadius: 2,
                           "&:hover": { bgcolor: COLORS.orangeDark },
                        }}
                     >
                        Adicionar aluno
                     </Button>
                  </Box>

                  {students.length === 0 && (
                     <Box textAlign="center" py={6}>
                        <SchoolIcon sx={{ fontSize: 56, color: "var(--bg)", mb: 1 }} />
                        <Typography color={COLORS.textSecondary} fontSize={14}>
                           Nenhum aluno adicionado ainda.
                           <br />
                           Digite o nome acima para começar.
                        </Typography>
                     </Box>
                  )}

                  {students.map((s) => (
                     <StudentCard
                        key={s.id}
                        student={s}
                        onRemove={() => removeStudent(s.id)}
                        onGradeChange={(bim, val) => updateGrade(s.id, bim, val)}
                     />
                  ))}
               </Box>
            )}

            {activeTab === 1 && <ResumoTab students={students} />}
         </Container>
      </Box>
   );
}

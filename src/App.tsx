import { Box, Container, Typography } from '@mui/material';
import './App.css'
import useHabitStore from './store/store'
import AddHabitForm from './components/add-habit-form';
import HabitList from './components/habit-list';
import { useEffect } from 'react';

function App() {
  const { fetchHabits } = useHabitStore();

  const store = useHabitStore();
  console.log(store);

  useEffect(() => {
    fetchHabits();
  }, []);

  return (
    <Container>
      <Box>
        {/* We use Boxes instead of Div in Material UI */}
        <Typography variant='h2' component="h1" gutterBottom align='center'>Habit Tracker</Typography>

        {/* Form */}
        <AddHabitForm />

        {/* List of Habits */}
        <HabitList />

        {/* Stats */}
      </Box>
    </Container>
  )
}

export default App

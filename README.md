# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
## ReadMe Contents:
---

- `Store` is basically a `custom hook` in Zustand

- Create your `store` in the `store` directory.
  > We'll name ours `useHabitStore`

- This store needs the `types` : what the data will look like, and for this we'll create an interface:
---
export interface Habit {
    id: string;
    name: string;
    frequency: "daily" | "weekly";
    completedDates : string[];
    createdAt: string;
}
---

- Now what we will pass to our store is an `interface` of this `Habit`, called `HabitState`
---
interface HabitState {
    habits: Habit[];
}
---

- What the store will initially look like:
---
const useHabitStore = create<HabitState>()((set, get) => {
    
})
---

- Add the return statement
return {
    habits: [],
}

- `Export` the `Store`
> export default useHabitStore;


- Let's build the UI/UX now...

## UI
---

- Create a `form` for `inputting` habits


- In `App.tsx`

---
import { Box, Container, Typography } from '@mui/material';
import './App.css'
import useHabitStore from './store/store'
import AddHabitForm from './components/add-habit-form';

function App() {

  const store = useHabitStore();
  console.log(store);

  return (
    <Container>
      <Box>
        {/* We use Boxes instead of Div in Material UI */}
        <Typography variant='h2' component="h1" gutterBottom align='center'>Habit Tracker</Typography>

        {/* Form */}
        <AddHabitForm />

        {/* List of Habits */}

        {/* Stats */}
      </Box>
    </Container>
  )
}

export default App
---

- Now let's use the `form` to `manipulate` our `Global State`...

---
import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import React, { useState } from 'react'
import useHabitStore from '../store/store';

const AddHabitForm = () => {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily")

  // lets use the useHabitStore
  const { habits, addHabit } = useHabitStore();

  console.log(habits);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(name.trim()) {
        addHabit(name, frequency);
        setName("");
    }
  };

  return <form onSubmit={handleSubmit}>
    <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
    }}>
        <TextField 
            label="Habit Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Enter habit name'
            fullWidth
        />
        <FormControl fullWidth>
            <InputLabel>Frequency</InputLabel>
            <Select
                value={frequency}
                label="Frequency"
                onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}
            >
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
            </Select>
        </FormControl>
        <Button
            type="submit"
            variant='contained'
            color="primary"
        >
            Add Habit
        </Button>
    </Box>
  </form>
}

export default AddHabitForm
---

- Now lets create a new component `habit-list.tsx`
- Rename the component to `HabitList`
- Import in `App.tsx`

[
Note
---
If you want to see the `State` of your `store` in the browser
  > Install `Redux Dev Tools` in browser.
  > Wrap your `store` in `devtools()`.
  > Refresh your browser.
  > Set it to `state` in the tab.
]

- Now let's create the Functions `removeHabit` and `toggleHabit` in our `store`.
---
interface HabitState {
    habits: Habit[];
    addHabit: (name:string, frequency: "daily" | "weekly") => void;
    removeHabit: (id: string) => void;
    toggleHabit: (id: string, date: string) => void;
}
---

- And then the logic for these functions:
---
removeHabit:(id) => set((state) => ({
    habits: state.habits.filter(habit => habit.id !== id),
})),
toggleHabit:(id, date) => set((state) => ({
    habits: state.habits.map((habit) => 
    habit.id === id
    ? {
        ...habit,
        completedDates: habit.completedDates.includes(date)
        ? habit.completedDates.filter((d) => d !== date)
        : [...habit.completedDates, date],
    } : habit
    )
}))
---

- Our `habit-list.tsx` looks like:
---
import { Box, Button, Grid, Paper, Typography } from '@mui/material'
import useHabitStore from '../store/store'
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

const HabitList = () => {
  const { habits, removeHabit, toggleHabit } = useHabitStore();

  const today = new Date().toISOString().split("T")[0];

  return (
    <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        mt: 4
    }}>
        {habits.map((habit) => (
            <Paper key={habit.id} elevation={2} sx={{p: 2}}>
                <Grid container alignItems="center">
                    <Grid xs={12} sm={8}>
                        <Typography variant='h6'>{habit.name}</Typography>
                        <Typography variant='body2' color="text.secondary">
                            {habit.frequency}
                        </Typography>
                    </Grid>
                    <Grid xs={12} sm={6}>
                        <Box
                            sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}
                        >
                            <Button 
                                variant='outlined'
                                color={habit.completedDates.includes(today) ? "success" : "primary"}
                                startIcon={<CheckCircleIcon />}
                                onClick={() => toggleHabit(habit.id, today)}
                            >
                                {habit.completedDates.includes(today)
                                ? "Completed"
                                : "Mark Complete"}
                            </Button>
                            <Button 
                                variant='outlined' 
                                color="error"
                                startIcon={<DeleteIcon />}
                                onClick={() => removeHabit(habit.id)}
                            >Remove</Button>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>
        ))}
    </Box>
  )
}

export default HabitList
---

## Persistence in Zustand
---

- There is no need for us to write our own logic for it.
- This logic comes right out of the box from `Zustand`.

- In our `store.tsx`, like with `devtools`, we wrap our store in `()` and add `persist`.

- It also takes a second argument, which is `name`.
  > name can be anything, but keep it related to the store. So we'll go with `habits-local`.
- You can also tell Zustand where to persist the data:
  > storage: createJSONStorage(() => localStorage),
  or
  > storage: createJSONStorage(() => sessionStorage),

# Creating the Streak stats
---
- In our `habit-list.tsx`, create a <Box></Box> under the `Grids`.
- 
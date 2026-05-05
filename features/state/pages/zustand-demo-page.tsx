"use client";

import { useMemo, useState, type FormEvent } from "react";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { IoAdd, IoRemove, IoTrashOutline } from "react-icons/io5";
import PageShell from "layouts/page-shell";
import VuiBox from "components/VuiBox";
import VuiButton from "components/VuiButton";
import VuiTypography from "components/VuiTypography";
import { useZustandDemoStore } from "store/use-zustand-demo-store";

function ZustandDemoPage() {
  const count = useZustandDemoStore((state) => state.count);
  const tasks = useZustandDemoStore((state) => state.tasks);
  const increment = useZustandDemoStore((state) => state.increment);
  const decrement = useZustandDemoStore((state) => state.decrement);
  const resetCounter = useZustandDemoStore((state) => state.resetCounter);
  const addTask = useZustandDemoStore((state) => state.addTask);
  const toggleTask = useZustandDemoStore((state) => state.toggleTask);
  const removeTask = useZustandDemoStore((state) => state.removeTask);
  const [draftTask, setDraftTask] = useState("");

  const completedCount = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  const submitTask = () => {
    if (!draftTask.trim()) {
      return;
    }

    addTask(draftTask);
    setDraftTask("");
  };

  const handleAddTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitTask();
  };

  return (
    <PageShell
      title="Zustand Demo"
      description="Simple global state demo with counter and task list."
      metrics={[
        { label: "Counter", value: String(count) },
        { label: "Completed Tasks", value: `${completedCount}/${tasks.length}` },
        { label: "Store", value: "Zustand" },
      ]}
    >
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1.5}>
                Counter Controls
              </VuiTypography>
              <VuiTypography variant="button" color="text" fontWeight="regular">
                The value below is shared global state from a Zustand store.
              </VuiTypography>
              <VuiBox mt={2}>
                <VuiTypography variant="h2" color="white" fontWeight="bold" data-testid="zustand-counter">
                  {count}
                </VuiTypography>
              </VuiBox>
              <Stack direction="row" spacing={1.5} mt={2}>
                <VuiButton color="info" iconOnly onClick={decrement} aria-label="Decrement counter">
                  <IoRemove />
                </VuiButton>
                <VuiButton color="success" iconOnly onClick={increment} aria-label="Increment counter">
                  <IoAdd />
                </VuiButton>
                <VuiButton color="warning" onClick={resetCounter}>
                  Reset
                </VuiButton>
              </Stack>
            </VuiBox>
          </Card>
        </Grid>
        <Grid item xs={12} md={7}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1.5}>
                Tasks
              </VuiTypography>
              <VuiBox component="form" onSubmit={handleAddTask} display="flex" gap={1.5} mb={2}>
                <TextField
                  fullWidth
                  size="small"
                  value={draftTask}
                  onChange={(event) => setDraftTask(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      submitTask();
                    }
                  }}
                  placeholder="Add a task"
                  inputProps={{ "data-testid": "zustand-task-input" }}
                  InputProps={{ sx: { color: "#fff" } }}
                />
                <VuiButton color="info" onClick={submitTask}>
                  Add
                </VuiButton>
              </VuiBox>
              <Stack spacing={1.25}>
                {tasks.map((task) => (
                  <VuiBox key={task.id}>
                    <VuiBox display="flex" justifyContent="space-between" alignItems="center">
                      <VuiTypography
                        variant="button"
                        color={task.done ? "success" : "white"}
                        fontWeight={task.done ? "medium" : "regular"}
                        sx={{
                          cursor: "pointer",
                          textDecoration: task.done ? "line-through" : "none",
                        }}
                        onClick={() => toggleTask(task.id)}
                      >
                        {task.title}
                      </VuiTypography>
                      <VuiBox display="flex" alignItems="center" gap={0.5}>
                        <Chip
                          size="small"
                          label={task.done ? "Done" : "Open"}
                          color={task.done ? "success" : "default"}
                          onClick={() => toggleTask(task.id)}
                        />
                        <IconButton
                          size="small"
                          aria-label={`Remove task ${task.title}`}
                          onClick={() => removeTask(task.id)}
                        >
                          <IoTrashOutline color="#f56565" />
                        </IconButton>
                      </VuiBox>
                    </VuiBox>
                    <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mt: 1 }} />
                  </VuiBox>
                ))}
              </Stack>
            </VuiBox>
          </Card>
        </Grid>
      </Grid>
    </PageShell>
  );
}

export default ZustandDemoPage;

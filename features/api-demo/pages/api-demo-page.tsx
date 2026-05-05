"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import PageShell from "layouts/page-shell";
import VuiBox from "components/VuiBox";
import VuiButton from "components/VuiButton";
import VuiTypography from "components/VuiTypography";
import type {
  CreateDemoItemRequest,
  DemoItem,
  DemoItemStatus,
  ReplaceDemoItemRequest,
} from "lib/api/contracts/demo-items";
import { ApiClientError } from "lib/api/error";
import { demoItemsApi } from "features/api-demo/services/demo-items-api";

const statusOptions: DemoItemStatus[] = ["todo", "in_progress", "done"];

const defaultCreateForm: CreateDemoItemRequest = {
  title: "",
  description: "",
  status: "todo",
};

const defaultReplaceForm: ReplaceDemoItemRequest = {
  title: "",
  description: "",
  status: "todo",
};

function normalizeError(error: unknown) {
  if (error instanceof ApiClientError) {
    return `${error.status}: ${error.message}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Unexpected error while calling API.";
}

function ApiDemoPage() {
  const [items, setItems] = useState<DemoItem[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [createForm, setCreateForm] = useState<CreateDemoItemRequest>(defaultCreateForm);
  const [replaceForm, setReplaceForm] = useState<ReplaceDemoItemRequest>(defaultReplaceForm);
  const [latestResponse, setLatestResponse] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  );

  const setFormFromItem = (item: DemoItem) => {
    setReplaceForm({
      title: item.title,
      description: item.description,
      status: item.status,
    });
  };

  const loadItems = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await demoItemsApi.list();
      setItems(data.items);
      setLatestResponse(data);

      if (!selectedId && data.items.length > 0) {
        setSelectedId(data.items[0].id);
        setFormFromItem(data.items[0]);
      } else if (selectedId && !data.items.some((item) => item.id === selectedId)) {
        setSelectedId("");
        setReplaceForm(defaultReplaceForm);
      }
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadItems();
  }, []);

  const loadOne = async (id: string) => {
    if (!id) {
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const item = await demoItemsApi.getById(id);
      setLatestResponse(item);
      setFormFromItem(item);
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage("");

    try {
      const created = await demoItemsApi.create(createForm);
      setLatestResponse(created);
      setCreateForm(defaultCreateForm);
      await loadItems();
      setSelectedId(created.id);
      setFormFromItem(created);
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleReplace = async () => {
    if (!selectedId) {
      return;
    }

    setIsSaving(true);
    setErrorMessage("");

    try {
      const updated = await demoItemsApi.replace(selectedId, replaceForm);
      setLatestResponse(updated);
      await loadItems();
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handlePatchStatus = async () => {
    if (!selectedId) {
      return;
    }

    const nextStatus: DemoItemStatus = replaceForm.status === "done" ? "in_progress" : "done";

    setIsSaving(true);
    setErrorMessage("");

    try {
      const updated = await demoItemsApi.patch(selectedId, { status: nextStatus });
      setLatestResponse(updated);
      setFormFromItem(updated);
      await loadItems();
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) {
      return;
    }

    setIsSaving(true);
    setErrorMessage("");

    try {
      const removed = await demoItemsApi.remove(selectedId);
      setLatestResponse(removed);
      setSelectedId("");
      setReplaceForm(defaultReplaceForm);
      await loadItems();
    } catch (error) {
      setErrorMessage(normalizeError(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PageShell
      title="API Client Demo"
      description="Reusable fetch skeleton for GET, POST, PUT, PATCH and DELETE."
      metrics={[
        { label: "Demo Items", value: String(items.length) },
        { label: "Selected Item", value: selectedItem ? "Yes" : "No" },
        { label: "API Base URL", value: process.env.NEXT_PUBLIC_API_BASE_URL ? "Custom" : "Local" },
      ]}
    >
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1.5}>
                GET
              </VuiTypography>
              <Stack spacing={1.5}>
                <TextField
                  select
                  size="small"
                  label="Select item"
                  value={selectedId}
                  onChange={(event) => {
                    const nextId = event.target.value;
                    setSelectedId(nextId);
                    if (nextId) {
                      void loadOne(nextId);
                    }
                  }}
                >
                  <MenuItem value="">None</MenuItem>
                  {items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.title}
                    </MenuItem>
                  ))}
                </TextField>
                <VuiBox display="flex" gap={1.25}>
                  <VuiButton color="info" onClick={() => void loadItems()} disabled={isLoading}>
                    Refresh List
                  </VuiButton>
                  <VuiButton
                    color="secondary"
                    onClick={() => void loadOne(selectedId)}
                    disabled={!selectedId || isLoading}
                  >
                    Load One
                  </VuiButton>
                </VuiBox>
              </Stack>
            </VuiBox>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <VuiBox p={3} component="form" onSubmit={handleCreate}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1.5}>
                POST
              </VuiTypography>
              <Stack spacing={1.5}>
                <TextField
                  size="small"
                  label="Title"
                  value={createForm.title}
                  onChange={(event) =>
                    setCreateForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                />
                <TextField
                  size="small"
                  label="Description"
                  value={createForm.description ?? ""}
                  onChange={(event) =>
                    setCreateForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                />
                <TextField
                  select
                  size="small"
                  label="Status"
                  value={createForm.status ?? "todo"}
                  onChange={(event) =>
                    setCreateForm((prev) => ({
                      ...prev,
                      status: event.target.value as DemoItemStatus,
                    }))
                  }
                >
                  {statusOptions.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </TextField>
                <VuiButton color="success" type="submit" disabled={isSaving}>
                  Create Item
                </VuiButton>
              </Stack>
            </VuiBox>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1.5}>
                PUT / PATCH / DELETE
              </VuiTypography>
              <Stack spacing={1.5}>
                <TextField
                  size="small"
                  label="Title"
                  value={replaceForm.title}
                  onChange={(event) =>
                    setReplaceForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  disabled={!selectedId}
                />
                <TextField
                  size="small"
                  label="Description"
                  value={replaceForm.description}
                  onChange={(event) =>
                    setReplaceForm((prev) => ({ ...prev, description: event.target.value }))
                  }
                  disabled={!selectedId}
                />
                <TextField
                  select
                  size="small"
                  label="Status"
                  value={replaceForm.status}
                  onChange={(event) =>
                    setReplaceForm((prev) => ({
                      ...prev,
                      status: event.target.value as DemoItemStatus,
                    }))
                  }
                  disabled={!selectedId}
                >
                  {statusOptions.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </TextField>
                <VuiBox display="flex" flexWrap="wrap" gap={1}>
                  <VuiButton
                    color="info"
                    onClick={() => void handleReplace()}
                    disabled={!selectedId || isSaving}
                  >
                    Replace (PUT)
                  </VuiButton>
                  <VuiButton
                    color="warning"
                    onClick={() => void handlePatchStatus()}
                    disabled={!selectedId || isSaving}
                  >
                    Patch Status
                  </VuiButton>
                  <VuiButton
                    color="error"
                    onClick={() => void handleDelete()}
                    disabled={!selectedId || isSaving}
                  >
                    Delete
                  </VuiButton>
                </VuiBox>
              </Stack>
            </VuiBox>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <VuiBox p={3}>
              <VuiTypography variant="lg" color="white" fontWeight="bold" mb={1}>
                Latest API Response
              </VuiTypography>
              {errorMessage ? (
                <VuiTypography color="error" variant="button" fontWeight="regular" mb={1.5}>
                  {errorMessage}
                </VuiTypography>
              ) : null}
              <VuiBox
                component="pre"
                data-testid="api-demo-response"
                sx={{
                  m: 0,
                  p: 1.5,
                  borderRadius: "8px",
                  background: "rgba(0, 0, 0, 0.25)",
                  color: "#cbd5e1",
                  fontSize: "0.75rem",
                  overflowX: "auto",
                }}
              >
                {JSON.stringify(latestResponse, null, 2)}
              </VuiBox>
            </VuiBox>
          </Card>
        </Grid>
      </Grid>
    </PageShell>
  );
}

export default ApiDemoPage;

import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { formatDate } from "@fullcalendar/core";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header";
import "./calendar.css";

let eventGuid = 0;
function createEventId() {
  return String(eventGuid++);
}

const todayStr = new Date().toISOString().replace(/T.*$/, "");

const INITIAL_EVENTS = [
  {
    id: createEventId(),
    title: "All-day event",
    start: todayStr,
  },
  {
    id: createEventId(),
    title: "Timed event",
    start: todayStr + "T12:00:00",
  },
];

function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );
}

const Calendar = () => {
  const theme = useTheme();
  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);

  // Dialog States
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [selectedDateInfo, setSelectedDateInfo] = useState(null);
  const [newEventTitle, setNewEventTitle] = useState("");

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedEventInfo, setSelectedEventInfo] = useState(null);

  // Handlers for Adding Events
  const handleDateSelect = (selectInfo) => {
    setSelectedDateInfo(selectInfo);
    setNewEventTitle("");
    setOpenAddDialog(true);
  };

  const handleAddEventConfirm = (e) => {
    if (e) e.preventDefault();
    if (newEventTitle.trim() && selectedDateInfo) {
      let calendarApi = selectedDateInfo.view.calendar;
      calendarApi.unselect();
      calendarApi.addEvent({
        id: createEventId(),
        title: newEventTitle.trim(),
        start: selectedDateInfo.startStr,
        end: selectedDateInfo.endStr,
        allDay: selectedDateInfo.allDay,
      });
    }
    handleCloseAddDialog();
  };

  const handleCloseAddDialog = () => {
    if (selectedDateInfo) {
      selectedDateInfo.view.calendar.unselect();
    }
    setOpenAddDialog(false);
    setSelectedDateInfo(null);
    setNewEventTitle("");
  };

  // Handlers for Deleting Events
  const handleEventClick = (clickInfo) => {
    setSelectedEventInfo(clickInfo);
    setOpenDeleteDialog(true);
  };

  const handleDeleteEventConfirm = () => {
    if (selectedEventInfo) {
      selectedEventInfo.event.remove();
    }
    setOpenDeleteDialog(false);
    setSelectedEventInfo(null);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setSelectedEventInfo(null);
  };

  const handleEvents = (events) => {
    setCurrentEvents(events);
  };

  return (
    <Box>
      <Header title="CALENDAR" subTitle="Full Calendar Interactive Page" />

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems="flex-start"
      >
        <Paper
          className="demo-app-sidebar"
          elevation={3}
          sx={{
            p: 2,
            width: { xs: "100%", md: "280px" },
            flexShrink: 0,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" align="center" gutterBottom fontWeight="bold">
            All Events ({currentEvents.length})
          </Typography>
          <Box component="ul" sx={{ pl: 2, m: 0 }}>
            {currentEvents.map((event) => (
              <li key={event.id} style={{ margin: "8px 0" }}>
                <Typography variant="body2" component="span" sx={{ fontWeight: "bold", mr: 1 }}>
                  {formatDate(event.start, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </Typography>
                <Typography variant="body2" component="span" sx={{ fontStyle: "italic" }}>
                  {event.title}
                </Typography>
              </li>
            ))}
          </Box>
        </Paper>

        <Paper
          className="demo-app-main"
          elevation={3}
          sx={{
            flexGrow: 1,
            width: "100%",
            p: 2,
            borderRadius: 2,
          }}
        >
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            initialView="dayGridMonth"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={weekendsVisible}
            initialEvents={INITIAL_EVENTS}
            select={handleDateSelect}
            eventContent={renderEventContent}
            eventClick={handleEventClick}
            eventsSet={handleEvents}
          />
        </Paper>
      </Stack>

      {/* Add New Event Dialog */}
      <Dialog
        open={openAddDialog}
        onClose={handleCloseAddDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <Box component="form" onSubmit={handleAddEventConfirm}>
          <DialogTitle sx={{ fontWeight: "bold", color: theme.palette.primary.main }}>
            Add New Event
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ mb: 2 }}>
              Please enter a title for your new calendar event:
            </DialogContentText>
            <TextField
              autoFocus
              margin="dense"
              label="Event Title"
              type="text"
              fullWidth
              variant="outlined"
              value={newEventTitle}
              onChange={(e) => setNewEventTitle(e.target.value)}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={handleCloseAddDialog} color="inherit" variant="outlined">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={!newEventTitle.trim()}
            >
              Add Event
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Delete Event Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={handleCloseDeleteDialog}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogTitle sx={{ fontWeight: "bold", color: theme.palette.error.main }}>
          Delete Event
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the event{" "}
            <strong>'{selectedEventInfo?.event?.title}'</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCloseDeleteDialog} color="inherit" variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleDeleteEventConfirm}
            variant="contained"
            color="error"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Calendar;



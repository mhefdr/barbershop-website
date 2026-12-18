/*
  Developer: Chris Foderingham Sr. (CXRF)
  Project: Vintage Barbershop Website
  File: js/calendar.js
  Responsibility: Appointment calendar, available times, and booking-form behavior.

  Student learning note:
  This file is separate from main.js on purpose. main.js controls the general
  website. calendar.js controls the appointment feature. This separation makes
  each file easier to learn, test, and maintain.

  Important project limitation:
  Bookings are stored in the bookedAppointments object in this browser session.
  They are not saved to a database and will be lost when the page is refreshed.
*/

// ===== 1. FIND THE CALENDAR HTML ELEMENTS =====
// Purpose: Connect JavaScript to the calendar and booking form elements in index.html.
// Logic: getElementById finds an element by its unique ID. If an element is missing,
// the result is null, so later functions check for required elements before using them.
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const selectedDateText = document.getElementById("selectedDateText");
const timeSlots = document.getElementById("timeSlots");
const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const customerService = document.getElementById("customerService");
const selectedTimeInput = document.getElementById("selectedTimeInput");
const bookingMessage = document.getElementById("bookingMessage");

// ===== 2. CALENDAR STATE =====
// Purpose: Store the month being displayed and the visitor's current selections.
// Logic: Date.getMonth() returns a zero-based month (January is 0 and December is 11).
const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null;
let selectedTime = "";

// ===== 3. APPOINTMENT TIME DATA =====
// Purpose: Define the appointment times offered on weekdays and Saturdays.
// Logic: getSlotsForDate() selects the correct array based on the chosen date's weekday.
const weekdaySlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const saturdaySlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
];

// Purpose: Track appointments already booked during this page session.
// Logic: Each property uses a date key (YYYY-MM-DD) and stores an array of booked time strings.
// Student note: A real website must load and save this information through a secure backend/database.
const bookedAppointments = {};

// ===== 4. DATE HELPER FUNCTIONS =====
// Purpose: Convert a month number into a readable month name.
// Logic: The array uses the same zero-based numbering as Date.getMonth().
const getMonthName = (monthIndex) => {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return monthNames[monthIndex];
};

// Purpose: Create a consistent date key for storing and looking up appointments.
// Logic: padStart(2, "0") adds a leading zero to one-digit months and days.
const formatDateKey = (year, month, day) => {
  const safeMonth = String(month + 1).padStart(2, "0");
  const safeDay = String(day).padStart(2, "0");

  return `${year}-${safeMonth}-${safeDay}`;
};

// Purpose: Display a date in a format people can read easily.
// Logic: toLocaleDateString formats the Date object using the requested options.
const formatReadableDate = (year, month, day) => {
  const date = new Date(year, month, day);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// Purpose: Determine whether a calendar date is earlier than today.
// Logic: Set both dates to midnight before comparing so the current time does not affect the result.
const isPastDate = (year, month, day) => {
  const compareDate = new Date(year, month, day);
  compareDate.setHours(0, 0, 0, 0);

  const todayOnly = new Date();
  todayOnly.setHours(0, 0, 0, 0);

  return compareDate < todayOnly;
};

// Purpose: Identify days when the barbershop is closed.
// Logic: Date.getDay() returns 0 for Sunday, 1 for Monday, and 6 for Saturday.
const isClosedDay = (year, month, day) => {
  const weekday = new Date(year, month, day).getDay();
  return weekday === 0; // Sunday is closed in the current demonstration schedule.
};

// Purpose: Return the correct time-slot list for a date.
// Logic: Saturday uses saturdaySlots, Sunday has no slots, and Monday-Friday use weekdaySlots.
const getSlotsForDate = (year, month, day) => {
  const weekday = new Date(year, month, day).getDay();

  if (weekday === 6) return saturdaySlots;
  if (weekday === 0) return [];

  return weekdaySlots;
};

// Purpose: Clear the currently selected date and time when the visitor changes months.
// Logic: Reset state and update the visible date, hidden input, and time-slot panel together.
const clearDateSelection = () => {
  selectedDate = null;
  selectedTime = "";

  if (selectedDateText) selectedDateText.textContent = "Choose a date";
  if (selectedTimeInput) selectedTimeInput.value = "";

  renderTimeSlots();
};

// ===== 5. RENDER THE MONTH CALENDAR =====
// Purpose: Draw the correct month and its clickable day buttons.
// Logic: Add blank cells before day one so dates line up under the correct weekday.
const renderCalendar = () => {
  if (!calendarGrid || !calendarMonthLabel) return;

  calendarMonthLabel.textContent = `${getMonthName(currentMonth)} ${currentYear}`;
  calendarGrid.innerHTML = "";

  // Purpose: Find the weekday of the month's first day and the number of days in the month.
  // Logic: Passing day 1 gets the first weekday; day 0 of the next month gets this month's last date.
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Purpose: Insert empty grid cells before the first date.
  // Logic: The calendar has seven columns, so the first date needs its correct weekday position.
  for (let cell = 0; cell < firstDayOfMonth; cell++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-empty";
    emptyCell.setAttribute("aria-hidden", "true");
    calendarGrid.appendChild(emptyCell);
  }

  // Purpose: Create one button for every day in the displayed month.
  // Logic: Each button receives state classes and a click listener for selecting that date.
  for (let day = 1; day <= daysInMonth; day++) {
    const dayButton = document.createElement("button");
    const dateKey = formatDateKey(currentYear, currentMonth, day);
    const dateIsPast = isPastDate(currentYear, currentMonth, day);
    const dateIsClosed = isClosedDay(currentYear, currentMonth, day);

    dayButton.type = "button";
    dayButton.textContent = String(day);
    dayButton.className = "calendar-day";
    dayButton.setAttribute("aria-label", formatReadableDate(currentYear, currentMonth, day));

    // Purpose: Visually identify today's date.
    if (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    ) {
      dayButton.classList.add("today");
    }

    // Purpose: Visually identify the date currently selected by the visitor.
    if (
      selectedDate &&
      selectedDate.year === currentYear &&
      selectedDate.month === currentMonth &&
      selectedDate.day === day
    ) {
      dayButton.classList.add("selected");
      dayButton.setAttribute("aria-pressed", "true");
    } else {
      dayButton.setAttribute("aria-pressed", "false");
    }

    // Purpose: Prevent visitors from choosing past dates or Sundays.
    // Logic: The native disabled property prevents keyboard and mouse activation.
    if (dateIsPast || dateIsClosed) {
      dayButton.disabled = true;
      dayButton.classList.add("disabled");
      dayButton.title = dateIsPast ? "Past dates cannot be booked" : "The barbershop is closed on Sundays";
    }

    // Purpose: Save the chosen date and refresh the calendar and time slots.
    dayButton.addEventListener("click", () => {
      selectedDate = {
        year: currentYear,
        month: currentMonth,
        day,
        key: dateKey,
      };
      selectedTime = "";

      if (selectedTimeInput) selectedTimeInput.value = "";
      if (selectedDateText) {
        selectedDateText.textContent = formatReadableDate(currentYear, currentMonth, day);
      }
      if (bookingMessage) {
        bookingMessage.textContent = "";
        bookingMessage.className = "booking-message";
      }

      renderCalendar();
      renderTimeSlots();
    });

    calendarGrid.appendChild(dayButton);
  }
};

// ===== 6. RENDER AVAILABLE TIME SLOTS =====
// Purpose: Display appointment times for the selected date.
// Logic: Remove old buttons, check the selected date, then create one button per available slot.
const renderTimeSlots = () => {
  if (!timeSlots) return;

  timeSlots.innerHTML = "";

  if (!selectedDate) {
    timeSlots.innerHTML = '<p class="booking-hint">Choose a date first to see available times.</p>';
    return;
  }

  const slots = getSlotsForDate(selectedDate.year, selectedDate.month, selectedDate.day);
  const bookedForDay = bookedAppointments[selectedDate.key] || [];

  if (slots.length === 0) {
    timeSlots.innerHTML = '<p class="booking-hint">No appointments are available for this date.</p>';
    return;
  }

  // Purpose: Build a selectable button for each appointment time.
  // Logic: Booked slots are disabled; the selected slot receives the selected class.
  slots.forEach((slot) => {
    const slotButton = document.createElement("button");
    const isBooked = bookedForDay.includes(slot);

    slotButton.type = "button";
    slotButton.className = "time-slot-btn";
    slotButton.textContent = isBooked ? `${slot} - Booked` : slot;
    slotButton.disabled = isBooked;

    if (selectedTime === slot) {
      slotButton.classList.add("selected");
      slotButton.setAttribute("aria-pressed", "true");
    } else {
      slotButton.setAttribute("aria-pressed", "false");
    }

    // Purpose: Save the selected appointment time.
    // Logic: Update both the JavaScript state and hidden form input, then redraw the buttons.
    slotButton.addEventListener("click", () => {
      selectedTime = slot;
      if (selectedTimeInput) selectedTimeInput.value = slot;
      renderTimeSlots();
    });

    timeSlots.appendChild(slotButton);
  });
};

// ===== 7. MONTH NAVIGATION =====
// Purpose: Move the displayed calendar to the previous month.
// Logic: When the month number drops below zero, wrap to December and subtract one year.
if (prevMonthBtn) {
  prevMonthBtn.addEventListener("click", () => {
    currentMonth--;

    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }

    clearDateSelection();
    renderCalendar();
  });
}

// Purpose: Move the displayed calendar to the next month.
// Logic: When the month number passes eleven, wrap to January and add one year.
if (nextMonthBtn) {
  nextMonthBtn.addEventListener("click", () => {
    currentMonth++;

    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }

    clearDateSelection();
    renderCalendar();
  });
}

// ===== 8. APPOINTMENT FORM SUBMISSION =====
// Purpose: Validate the visitor's selections and record a demonstration booking.
// Logic: Stop the browser's normal form submission, check required values, then store the time in memory.
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Purpose: Read and clean the visitor's form values.
    // Logic: trim() removes spaces from the beginning and end of the name.
    const nameValue = customerName ? customerName.value.trim() : "";
    const serviceValue = customerService ? customerService.value : "";
    const timeValue = selectedTimeInput ? selectedTimeInput.value : "";

    // Purpose: Stop incomplete bookings and explain what the visitor must provide.
    if (nameValue === "" || serviceValue === "" || !selectedDate || timeValue === "") {
      if (bookingMessage) {
        bookingMessage.textContent = "Please choose a date, time, name, and service.";
        bookingMessage.className = "booking-message error";
      }
      return;
    }

    // Purpose: Create an array for this date if no bookings have been recorded yet.
    // Logic: The date key identifies the correct group of booked appointment times.
    if (!bookedAppointments[selectedDate.key]) {
      bookedAppointments[selectedDate.key] = [];
    }

    // Purpose: Check again that the selected time has not already been booked in this session.
    // Logic: This is a second check before adding the appointment to the array.
    if (bookedAppointments[selectedDate.key].includes(timeValue)) {
      if (bookingMessage) {
        bookingMessage.textContent = "That time is no longer available. Please choose another.";
        bookingMessage.className = "booking-message error";
      }
      renderTimeSlots();
      return;
    }

    // Purpose: Record the appointment in the browser's current JavaScript session.
    // Logic: push() adds the chosen time to the array for the selected date.
    bookedAppointments[selectedDate.key].push(timeValue);

    if (bookingMessage) {
      bookingMessage.textContent = `${nameValue}, your ${serviceValue} appointment is booked for ${formatReadableDate(
        selectedDate.year,
        selectedDate.month,
        selectedDate.day,
      )} at ${timeValue}.`;
      bookingMessage.className = "booking-message success";
    }

    // Purpose: Clear the form and selected time after a successful demonstration booking.
    // Logic: reset() clears the form fields; the selected date remains visible for another booking.
    bookingForm.reset();
    selectedTime = "";
    if (selectedTimeInput) selectedTimeInput.value = "";
    renderTimeSlots();
  });
}

// ===== 9. START THE CALENDAR =====
// Purpose: Draw the first calendar month and show the initial time-slot instruction.
// Logic: These function calls run once when this script is loaded by index.html.
renderCalendar();
renderTimeSlots();

import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { describe, test, expect } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import OpenEmail from "./OpenEmail";

// Mock reducer
const mockReducer = {
  selectedEmailData: {
    selectedEmailItem: {
      emailTo_db: "test@example.com",
      subject_db: "Test Subject",
      updatedAt: "2025-09-09T12:34:56.000Z",
      text_db: "This is a test message.",
    },
  },
};

const renderWithStore = (state = mockReducer) => {
  const store = configureStore({
    reducer: () => state,
  });
  return render(
    <Provider store={store}>
      <OpenEmail />
    </Provider>
  );
};

describe("OpenEmail Component", () => {
  test("renders To field with correct email", () => {
    renderWithStore();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  test("renders Subject correctly", () => {
    renderWithStore();
    expect(screen.getByText("Test Subject")).toBeInTheDocument();
  });

  test("renders Date & Time correctly", () => {
    renderWithStore();
    expect(screen.getByText(/2025-09-09/)).toBeInTheDocument();
    expect(screen.getByText(/12:34:56/)).toBeInTheDocument();
  });

  test("renders Message content", () => {
    renderWithStore();
    expect(screen.getByText("This is a test message.")).toBeInTheDocument();
  });
});

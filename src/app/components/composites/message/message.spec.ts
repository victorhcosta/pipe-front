import { signal } from "@angular/core";

import { render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import {

import { expect } from "vitest";
import {
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
} from "./test-matchers";

expect.extend({
  toBeInTheDocument,
  toBeChecked,
  toBeDisabled,
  toHaveAttribute,
  toBeVisible,
  toBeEnabled,
  toContainHTML,
  toHaveClass,
  toHaveTextContent,
  toContainElement,
});

	MessageComponent,
	type MessageSize,
	type MessageState,
	type MessageType,
} from "./message.component";

describe("MessageComponent", () => {
	async function setup(
		props: {
			type?: MessageType;
			size?: MessageSize;
			state?: MessageState;
			sender?: string;
			role?: string;
			preview?: string;
			timestamp?: string;
			datetime?: string;
			attachment?: boolean;
			attachmentName?: string;
			actions?: "none" | "hover";
			grouping?: "none" | "header";
			groupingLabel?: string;
			onOpen?: () => void;
			onReply?: () => void;
			onArchive?: () => void;
		} = {},
	) {
		return render(MessageComponent, {
			componentProperties: {
				type: signal(props.type ?? "direct"),
				size: signal(props.size ?? "default"),
				state: signal(props.state ?? "unread"),
				sender: signal(props.sender ?? "Ana Souza"),
				role: signal(props.role ?? "Mentor(a)"),
				preview: signal(props.preview ?? "Feedback from the mock interview"),
				timestamp: signal(props.timestamp ?? "14:32"),
				datetime: signal(props.datetime ?? "2026-10-14T14:32"),
				attachment: signal(props.attachment ?? false),
				attachmentName: signal(props.attachmentName ?? "interview-feedback.pdf"),
				actions: signal(props.actions ?? "none"),
				grouping: signal(props.grouping ?? "none"),
				groupingLabel: signal(props.groupingLabel ?? "Hoje"),
				onOpen: { emit: props.onOpen ?? (() => {}) },
				onReply: { emit: props.onReply ?? (() => {}) },
				onArchive: { emit: props.onArchive ?? (() => {}) },
			} as never,
		});
	}

	it("should render sender, role, preview and timestamp when no props are provided", async () => {
		await setup();

		expect(screen.getByText("Ana Souza")).toBeInTheDocument();
		expect(screen.getByText("· Mentor(a)")).toBeInTheDocument();
		expect(screen.getByText("Feedback from the mock interview")).toBeInTheDocument();
		const time = screen.getByText("14:32");
		expect(time.tagName.toLowerCase()).toBe("time");
		expect(time).toHaveAttribute("datetime", "2026-10-14T14:32");
	});

	it("should include unread text in the accessible name when state is unread", async () => {
		await setup({ state: "unread" });

		expect(
			screen.getByRole("button", { name: /Ana Souza — mensagem não lida/ }),
		).toBeInTheDocument();
	});

	it("shouldn't include unread text in the accessible name when state is read", async () => {
		await setup({ state: "read" });

		expect(
			screen.getByRole("button", { name: /Ana Souza — Feedback/ }),
		).not.toHaveAccessibleName(/não lida/);
	});

	it("should show initials avatar when type is direct", async () => {
		await setup({ type: "direct", sender: "Bruno Lima" });

		expect(screen.getByText("BL")).toHaveAttribute("aria-hidden", "true");
	});

	it("should render the attachment chip when attachment is true", async () => {
		await setup({ attachment: true, attachmentName: "portfolio.pdf" });

		expect(screen.getByText("portfolio.pdf")).toBeInTheDocument();
	});

	it("should mark the row with aria-current when state is selected", async () => {
		const { container } = await setup({ state: "selected" });

		const item = container.querySelector("li");
		expect(item).toHaveAttribute("aria-current", "true");
	});

	it("should emit onOpen when the row is clicked", async () => {
		const user = userEvent.setup();
		const onOpen = vi.fn();
		await setup({ onOpen });

		await user.click(screen.getByRole("button", { name: /Ana Souza/ }));

		expect(onOpen).toHaveBeenCalledTimes(1);
	});

	it("should emit onReply and onArchive when hover actions are clicked", async () => {
		const user = userEvent.setup();
		const onReply = vi.fn();
		const onArchive = vi.fn();
		await setup({ actions: "hover", onReply, onArchive });

		await user.click(screen.getByRole("button", { name: "Responder" }));
		await user.click(screen.getByRole("button", { name: "Arquivar" }));

		expect(onReply).toHaveBeenCalledTimes(1);
		expect(onArchive).toHaveBeenCalledTimes(1);
	});

	it("should render the grouping header above the row when grouping is header", async () => {
		const { container } = await setup({
			grouping: "header",
			groupingLabel: "Ontem",
		});

		expect(screen.getByText("Ontem")).toBeInTheDocument();
		const header = container.querySelector("p");
		const item = container.querySelector("li");
		expect(header!.compareDocumentPosition(item!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
	});

	it("should apply compact spacing when size is sm", async () => {
		const { container } = await setup({ size: "sm" });

		expect(container.querySelector("li")).toHaveClass("px-3", "py-2");
	});
});

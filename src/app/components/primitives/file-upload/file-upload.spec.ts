import { signal } from "@angular/core";

import { fireEvent, render, screen } from "@testing-library/angular";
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

	FileUploadComponent,
	type FileUploadRejection,
	type FileUploadSize,
	type FileUploadVariant,
} from "./file-upload.component";

function createFile(name: string, size = 4, type = "application/pdf"): File {
	return new File([new Uint8Array(size)], name, { type });
}

function selectFiles(input: HTMLInputElement, files: File[]): void {
	Object.defineProperty(input, "files", {
		value: files,
		configurable: true,
	});
	fireEvent.change(input);
}

describe("FileUploadComponent", () => {
	async function setup(
		props: {
			variant?: FileUploadVariant;
			size?: FileUploadSize;
			accept?: string;
			multiple?: boolean;
			maxSize?: number | null;
			maxFiles?: number | null;
			value?: File[];
			defaultValue?: File[];
			label?: string;
			description?: string;
			error?: string;
			name?: string;
			required?: boolean;
			disabled?: boolean;
			uploading?: boolean;
			onFilesChange?: (files: File[]) => void;
			onReject?: (rejection: FileUploadRejection) => void;
		} = {},
	) {
		return render(FileUploadComponent, {
			componentProperties: {
				variant: signal(props.variant ?? "dropzone"),
				size: signal(props.size ?? "default"),
				accept: signal(props.accept ?? ""),
				multiple: signal(props.multiple ?? false),
				maxSize: signal(props.maxSize ?? null),
				maxFiles: signal(props.maxFiles ?? null),
				value: signal(props.value ?? []),
				defaultValue: signal(props.defaultValue ?? []),
				label: signal(props.label ?? "Currículo"),
				description: signal(props.description ?? ""),
				error: signal(props.error ?? ""),
				name: signal(props.name ?? ""),
				required: signal(props.required ?? false),
				disabled: signal(props.disabled ?? false),
				uploading: signal(props.uploading ?? false),
				onFilesChange: { emit: props.onFilesChange ?? (() => {}) },
				onReject: { emit: props.onReject ?? (() => {}) },
			} as never,
		});
	}

	it("should render the dropzone with a labelled file input when no variant is provided", async () => {
		await setup();

		const input = screen.getByLabelText("Currículo");
		expect(input).toHaveAttribute("type", "file");
		expect(
			screen.getByRole("button", { name: /Currículo/ }),
		).toBeInTheDocument();
	});

	it("should show the selected filename in compact variant when files are chosen", async () => {
		const onFilesChange = vi.fn();
		await setup({
			variant: "compact",
			label: "Currículo",
			onFilesChange,
		});
		const file = createFile("curriculo.pdf");

		selectFiles(screen.getByLabelText("Currículo") as HTMLInputElement, [
			file,
		]);

		expect(onFilesChange).toHaveBeenCalledWith([file]);
		expect(screen.getAllByText("curriculo.pdf").length).toBeGreaterThan(0);
	});

	it("should reject the file when it exceeds maxSize", async () => {
		const onReject = vi.fn();
		const onFilesChange = vi.fn();
		await setup({
			maxSize: 10,
			label: "Currículo",
			onReject,
			onFilesChange,
		});

		selectFiles(screen.getByLabelText("Currículo") as HTMLInputElement, [
			createFile("grande.pdf", 20),
		]);

		expect(onReject).toHaveBeenCalledTimes(1);
		expect(onReject).toHaveBeenCalledWith(
			expect.objectContaining({ reason: "size" }),
		);
		expect(onFilesChange).not.toHaveBeenCalled();
		expect(screen.getAllByText(/maior que/).length).toBeGreaterThan(0);
	});

	it("should reject the file when its type is not accepted", async () => {
		const onReject = vi.fn();
		await setup({
			accept: ".pdf",
			label: "Currículo",
			onReject,
		});

		selectFiles(screen.getByLabelText("Currículo") as HTMLInputElement, [
			createFile("foto.png", 4, "image/png"),
		]);

		expect(onReject).toHaveBeenCalledWith(
			expect.objectContaining({ reason: "type" }),
		);
		expect(screen.getAllByText(/não aceito/).length).toBeGreaterThan(0);
	});

	it("should reject extra files when maxFiles is reached", async () => {
		const onReject = vi.fn();
		const onFilesChange = vi.fn();
		const first = createFile("curriculo.pdf");
		await setup({
			multiple: true,
			maxFiles: 1,
			defaultValue: [first],
			label: "Currículo",
			onReject,
			onFilesChange,
		});

		selectFiles(screen.getByLabelText("Currículo") as HTMLInputElement, [
			createFile("carta.pdf"),
		]);

		expect(onReject).toHaveBeenCalledWith(
			expect.objectContaining({ reason: "count" }),
		);
		expect(onFilesChange).not.toHaveBeenCalled();
	});

	it("should set aria-invalid and link the error message when error is provided", async () => {
		await setup({
			label: "Currículo",
			error: "File must be under 10 MB",
		});

		const input = screen.getByLabelText("Currículo");
		const alert = screen.getByRole("alert");

		expect(input).toHaveAttribute("aria-invalid", "true");
		expect(alert).toHaveTextContent("File must be under 10 MB");
		expect(input).toHaveAttribute("aria-describedby", alert.id);
	});

	it("should disable the input and trigger when disabled is true", async () => {
		await setup({ label: "Currículo", disabled: true });

		expect(screen.getByLabelText("Currículo")).toBeDisabled();
		expect(screen.getByRole("button", { name: /Currículo/ })).toBeDisabled();
	});

	it("should remove a selected file when its remove button is clicked", async () => {
		const user = userEvent.setup();
		const onFilesChange = vi.fn();
		const file = createFile("curriculo.pdf");
		await setup({
			label: "Currículo",
			defaultValue: [file],
			onFilesChange,
		});

		await user.click(
			screen.getByRole("button", { name: "Remover curriculo.pdf" }),
		);

		expect(onFilesChange).toHaveBeenCalledWith([]);
		expect(screen.queryByText("curriculo.pdf")).not.toBeInTheDocument();
	});

	it("should render a progressbar and aria-busy when uploading is true", async () => {
		await setup({
			label: "Currículo",
			uploading: true,
			defaultValue: [createFile("curriculo.pdf")],
		});

		const progressbar = screen.getByRole("progressbar", {
			name: "Enviando curriculo.pdf",
		});
		expect(progressbar).toHaveAttribute("aria-valuenow", "60");
		expect(
			document.querySelector('[aria-busy="true"]'),
		).toBeInTheDocument();
	});

	it("should highlight the dropzone when a drag is over it", async () => {
		await setup({ label: "Currículo" });
		const dropzone = screen.getByRole("button", { name: /Currículo/ });

		fireEvent.dragOver(dropzone);
		expect(dropzone.className).toContain("border-primary");

		fireEvent.dragLeave(dropzone);
		expect(dropzone.className).not.toContain("border-primary");
	});
});

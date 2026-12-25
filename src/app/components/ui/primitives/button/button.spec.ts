import { signal } from "@angular/core";

import { fireEvent, render, screen } from "@testing-library/angular";
import userEvent from "@testing-library/user-event";

import { ButtonComponent, type ButtonSize, type ButtonVariant } from "./button.component";

describe("ButtonComponent", () => {
	async function setup(
		props: {
			variant?: ButtonVariant;
			color?:
				| "primary"
				| "accent"
				| "success"
				| "warning"
				| "info"
				| "danger";
			size?: ButtonSize;
			type?: "button" | "submit" | "reset";
			disabled?: boolean;
			loading?: boolean;
			label?: string;
			element?: "button" | "a";
			href?: string;
			onClick?: () => void;
		} = {},
	) {
		return render(ButtonComponent, {
			componentProperties: {
				variant: signal(props.variant ?? "default"),
				color: signal(props.color ?? "primary"),
				size: signal(props.size ?? "default"),
				type: signal(props.type ?? "button"),
				disabled: signal(props.disabled ?? false),
				loading: signal(props.loading ?? false),
				leadingIcon: signal(false),
				trailingIcon: signal(false),
				label: signal(props.label ?? "Button"),
				element: signal(props.element ?? "button"),
				href: signal(props.href ?? ""),
				onClick: { emit: props.onClick ?? (() => {}) },
			} as never,
		});
	}

	it("should render the button with the default label when no label is provided", async () => {
		await setup();

		expect(screen.getByRole("button", { name: "Button" })).toBeTruthy();
	});

	it("should render the button with the custom label when label is provided", async () => {
		await setup({ label: "Salvar perfil" });

		expect(
			screen.getByRole("button", { name: "Salvar perfil" }),
		).toBeTruthy();
	});

	it("should apply disabled attribute when disabled is true", async () => {
		await setup({ label: "Desativado", disabled: true });

		expect((screen.getByRole("button", { name: "Desativado" }) as HTMLButtonElement).disabled).toBe(
			true,
		);
	});

	it("shouldn't apply disabled attribute when disabled is false", async () => {
		await setup({ label: "Ativado", disabled: false });

		expect(
			(screen.getByRole("button", { name: "Ativado" }) as HTMLButtonElement).disabled,
		).toBe(false);
	});

	it("should set aria-busy to true when loading is true", async () => {
		await setup({ label: "Carregando", loading: true });

		expect(
			screen.getByRole("button", { name: /Carregando/ }).getAttribute(
				"aria-busy",
			),
		).toBe("true");
	});

	it("shouldn't set aria-busy when loading is false", async () => {
		await setup({ label: "Pronto", loading: false });

		expect(
			screen.getByRole("button", { name: "Pronto" }).getAttribute(
				"aria-busy",
			),
		).toBeNull();
	});

	it("should set type attribute to submit when type is submit", async () => {
		await setup({ label: "Enviar", type: "submit" });

		expect(
			screen.getByRole("button", { name: "Enviar" }).getAttribute("type"),
		).toBe("submit");
	});

	it("should render an anchor when element is a", async () => {
		await setup({ element: "a", href: "/goals", label: "Metas" });

		expect(
			screen.getByRole("link", { name: "Metas" }).getAttribute("href"),
		).toBe("/goals");
	});

	it("should emit click output when the button is clicked", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		await setup({ label: "Clique", onClick });

		await user.click(screen.getByRole("button", { name: "Clique" }));
		expect(onClick).toHaveBeenCalledTimes(1);
	});

	it("shouldn't emit click output when the button is disabled", async () => {
		const user = userEvent.setup();
		const onClick = vi.fn();
		await setup({ label: "Bloqueado", disabled: true, onClick });

		fireEvent.click(screen.getByRole("button", { name: "Bloqueado" }));
		expect(onClick).not.toHaveBeenCalled();
	});
});

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Route } from "../routes/index";
import { offer } from "../lib/offer-pt";

const Page = Route.options.component!;

afterEach(cleanup);

describe("Página de formação em Portugal", () => {
  it("permite navegar pelas cinco amostras e ampliar a imagem", () => {
    render(<Page />);
    const hero = screen.getByRole("link", { name: "QUERO COMEÇAR AGORA" });
    expect(hero).toHaveAttribute("href", "#planos");
    expect(hero).not.toHaveAttribute("data-trackup-value");
    expect(screen.getByRole("link", { name: "Abrir imagem: Sistema de travagem" })).toHaveAttribute("href", "/materiais/1.webp");
    fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("img", { name: "Amostra ilustrada: Sistema de arrefecimento" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Diagnóstico de avarias" }));
    expect(screen.getByRole("link", { name: "Abrir imagem: Diagnóstico de avarias" })).toHaveAttribute("href", "/materiais/5.webp");
    fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("img", { name: "Amostra ilustrada: Sistema de travagem" })).toBeVisible();
  });

  it("mantém os três checkouts originais e permite fechar a oferta com Escape", () => {
    render(<Page />);
    const professional = screen.getByRole("link", { name: "QUERO O PLANO PROFISSIONAL" });
    expect(professional).toHaveAttribute("href", offer.professional.checkoutUrl);
    expect(professional).toHaveAttribute("data-trackup-value", String(offer.professional.price));
    expect(professional).toHaveAttribute("data-trackup-currency", "EUR");
    const basicButton = screen.getByRole("button", { name: "COMEÇAR COM O BÁSICO" });
    expect(basicButton).not.toHaveAttribute("data-trackup-value");
    fireEvent.click(basicButton);
    const modal = screen.getByRole("dialog");
    const upgrade = within(modal).getByRole("link", { name: /SIM, QUERO O PROFISSIONAL/ });
    const basic = within(modal).getByRole("link", { name: /Não, continuar com o Básico/ });
    expect(upgrade).toHaveAttribute("href", offer.professionalUpgrade.checkoutUrl);
    expect(upgrade).toHaveAttribute("data-trackup-value", String(offer.professionalUpgrade.price));
    expect(upgrade).toHaveAttribute("data-trackup-currency", "EUR");
    expect(basic).toHaveAttribute("href", offer.basic.checkoutUrl);
    expect(basic).toHaveAttribute("data-trackup-value", String(offer.basic.price));
    expect(basic).toHaveAttribute("data-trackup-currency", "EUR");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });

  it("navega entre avaliações e mostra o certificado no plano correto", () => {
    render(<Page />);
    fireEvent.click(screen.getByRole("button", { name: "Avaliação seguinte" }));
    expect(screen.getByText("Jennifer S. Luz")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Recebo um certificado?" }));
    expect(screen.getByText("O Plano Profissional inclui um certificado digital de conclusão.")).toBeVisible();
  });
});

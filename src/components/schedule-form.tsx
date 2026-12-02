import { withBase } from "@/lib/utils";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { activeSpecialties, scheduleMessage, whatsappHref } from "@/lib/clinic";

const ATENDIMENTO = ["Unimed", "Cassi", "Particular"] as const;

export function ScheduleForm() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [convenio, setConvenio] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [aceite, setAceite] = useState(false);
  const [error, setError] = useState("");
  const nomeRef = useRef<HTMLInputElement>(null);
  const aceiteRef = useRef<HTMLInputElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nome.trim()) {
      setError("Escreva o nome do responsável, por favor.");
      nomeRef.current?.focus();
      return;
    }
    if (!aceite) {
      setError("Para continuar, marque que você concorda com a Política de Privacidade.");
      aceiteRef.current?.focus();
      return;
    }
    setError("");
    const href = whatsappHref(
      scheduleMessage({ nome, idade, especialidade, convenio, periodo }),
    );
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4" noValidate>
      <Field label="Nome do responsável" id="agendar-nome" required>
        <input
          ref={nomeRef}
          id="agendar-nome"
          name="nome"
          autoComplete="name"
          required
          aria-invalid={error !== "" && !nome.trim()}
          aria-describedby={error ? "agendar-erro" : undefined}
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          className="field"
        />
      </Field>
      <Field label="Idade de quem vai ser atendido" id="agendar-idade">
        <input
          id="agendar-idade"
          name="idade"
          inputMode="numeric"
          value={idade}
          onChange={(event) => setIdade(event.target.value)}
          className="field"
        />
      </Field>
      <Field label="Especialidade" id="agendar-especialidade">
        <select
          id="agendar-especialidade"
          name="especialidade"
          value={especialidade}
          onChange={(event) => setEspecialidade(event.target.value)}
          className="field"
        >
          <option value="">Selecione</option>
          {activeSpecialties().map((item) => (
            <option key={item.nome} value={item.nome}>
              {item.nome}
            </option>
          ))}
          <option value="Ainda não sei">Ainda não sei</option>
        </select>
      </Field>
      <Field label="Convênio ou particular" id="agendar-atendimento">
        <select
          id="agendar-atendimento"
          name="convenio"
          value={convenio}
          onChange={(event) => setConvenio(event.target.value)}
          className="field"
        >
          <option value="">Selecione</option>
          {ATENDIMENTO.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Melhor dia ou período" id="agendar-periodo">
        <input
          id="agendar-periodo"
          name="periodo"
          value={periodo}
          onChange={(event) => setPeriodo(event.target.value)}
          className="field"
        />
      </Field>
      <p className="text-[0.9375rem] leading-normal text-ink-soft">
        Essas informações servem só para montar a sua mensagem no WhatsApp. Nada
        fica guardado neste site. Por favor, não coloque aqui diagnósticos nem
        outros dados de saúde.
      </p>
      <label className="flex min-h-11 items-start gap-3 text-[0.9375rem] leading-normal text-ink">
        <input
          ref={aceiteRef}
          type="checkbox"
          aria-invalid={error !== "" && !aceite}
          checked={aceite}
          onChange={(event) => setAceite(event.target.checked)}
          className="mt-1 size-5 shrink-0 accent-accent"
        />
        <span>
          Li e concordo com a{" "}
          <a href={withBase("/privacidade")} className="font-medium text-accent underline underline-offset-4">
            Política de Privacidade
          </a>
        </span>
      </label>
      {error ? (
        <p id="agendar-erro" role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Enviar pelo WhatsApp
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {children}
    </div>
  );
}

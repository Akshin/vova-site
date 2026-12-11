"use client";

import { useState } from "react";

/** Копирует через Clipboard API, а если браузер не даёт — через временное поле и execCommand. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
    }
  }
}

/** Кнопка «Скопировать почту». Если копирование недоступно — остаётся ссылка mailto. */
export function CopyEmail({ email, label, doneLabel }: { email: string; label: string; doneLabel: string }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    if (!(await copyText(email))) return;
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };

  return (
    <button type="button" className="contact__copy" onClick={copy}>
      <span role="status">{done ? doneLabel : label}</span>
    </button>
  );
}

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { workshopSchema, HEARD_FROM, type WorkshopValues } from "@/lib/validation/schemas";
import { useSubmitLead } from "@/hooks/mutations/useSubmitLead";
import { SelectField, SubmitButton, TextField, TextareaField } from "./fields";
import { FormSuccess } from "./FormSuccess";

/** Founder's Evening seat request → /api/leads (kind "workshop"). */
export function WorkshopForm() {
  const { register, handleSubmit, formState, getValues } = useForm<WorkshopValues>({
    resolver: zodResolver(workshopSchema),
    defaultValues: { heardFrom: "LinkedIn" },
  });
  const mutation = useSubmitLead();
  const e = formState.errors;
  const done = mutation.isSuccess;

  return (
    <form className={`fm${done ? " done" : ""}`} noValidate onSubmit={handleSubmit((values) => mutation.mutate({ kind: "workshop", values }))}>
      <div className="row2">
        <TextField label="Your name" required autoComplete="name" registration={register("name")} error={e.name?.message} />
        <TextField label="Email" required type="email" autoComplete="email" registration={register("email")} error={e.email?.message} />
      </div>
      <div className="row2">
        <TextField label="Phone" required type="tel" autoComplete="tel" registration={register("phone")} error={e.phone?.message} />
        <SelectField label="How did you hear about me?" options={HEARD_FROM} registration={register("heardFrom")} error={e.heardFrom?.message} />
      </div>
      <TextareaField label="Your idea in one line" required rows={3} registration={register("idea")} error={e.idea?.message} />

      <SubmitButton pending={mutation.isPending}>Reserve my seat</SubmitButton>
      {mutation.isError && (
        <span className="fail" role="alert">
          {mutation.error.message}
        </span>
      )}
      {done && (
        <FormSuccess
          reply="Small on purpose, so every idea gets heard. You will get the joining link and payment details by email."
          prefill={{ name: getValues("name"), email: getValues("email") }}
        />
      )}
    </form>
  );
}

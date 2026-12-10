"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { coachingSchema, HEARD_FROM, IDENTITIES, type CoachingValues } from "@/lib/validation/schemas";
import { useSubmitLead } from "@/hooks/mutations/useSubmitLead";
import { SelectField, SubmitButton, TextField, TextareaField } from "./fields";
import { FormSuccess } from "./FormSuccess";

/** Business coaching application → /api/leads (kind "coaching"). */
export function CoachingForm() {
  const { register, handleSubmit, formState, getValues } = useForm<CoachingValues>({
    resolver: zodResolver(coachingSchema),
    defaultValues: { identity: "Running a business", heardFrom: "LinkedIn" },
  });
  const mutation = useSubmitLead();
  const e = formState.errors;
  const done = mutation.isSuccess;

  return (
    <form className={`fm${done ? " done" : ""}`} noValidate onSubmit={handleSubmit((values) => mutation.mutate({ kind: "coaching", values }))}>
      <div className="row2">
        <TextField label="Your name" required autoComplete="name" registration={register("name")} error={e.name?.message} />
        <TextField label="Email" required type="email" autoComplete="email" registration={register("email")} error={e.email?.message} />
      </div>
      <div className="row2">
        <TextField label="Phone" required type="tel" autoComplete="tel" registration={register("phone")} error={e.phone?.message} />
        <SelectField label="Where are you now" options={IDENTITIES} registration={register("identity")} error={e.identity?.message} />
      </div>
      <TextareaField label="What do you want to build?" required rows={3} registration={register("build")} error={e.build?.message} />
      <TextareaField label="What have you already tried?" rows={3} registration={register("tried")} error={e.tried?.message} />
      <SelectField label="How did you hear about me?" options={HEARD_FROM} registration={register("heardFrom")} error={e.heardFrom?.message} />

      <SubmitButton pending={mutation.isPending}>Send application</SubmitButton>
      {mutation.isError && (
        <span className="fail" role="alert">
          {mutation.error.message}
        </span>
      )}
      {done && (
        <FormSuccess
          reply="I read every application myself. If it is a fit, we talk for 20 minutes before anything is paid."
          prefill={{ name: getValues("name"), email: getValues("email") }}
        />
      )}
    </form>
  );
}

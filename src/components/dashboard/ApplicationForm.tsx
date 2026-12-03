import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { STAGES, STAGE_ORDER, todayISO } from "@/lib/stages";
import { SOURCE_LABELS, type Application, type ApplicationInput, type ApplicationSource } from "@/types/application";

const schema = z
  .object({
    company: z.string().trim().min(1, "Add the company name").max(100),
    position: z.string().trim().min(1, "Add the role you applied for").max(100),
    submissionDate: z.string().min(1, "Pick the date you applied"),
    source: z.enum(["linkedin", "company-website", "referral", "indeed", "other"]),
    status: z.enum(["applied", "hr-call", "technical", "offer", "rejected", "no-response"]),
    lastContactDate: z.string().optional(),
    recruiterName: z.string().trim().max(100).optional(),
    recruiterEmail: z.string().trim().email("That email doesn't look right").optional().or(z.literal("")),
    recruiterPhone: z.string().trim().max(40).optional(),
    notes: z.string().max(2000).optional(),
  })
  .refine((d) => !d.lastContactDate || d.lastContactDate >= d.submissionDate, {
    path: ["lastContactDate"],
    message: "Last contact can't be before you applied",
  });

type Values = z.infer<typeof schema>;

const empty = (): Values => ({
  company: "",
  position: "",
  submissionDate: todayISO(),
  source: "linkedin",
  status: "applied",
  lastContactDate: "",
  recruiterName: "",
  recruiterEmail: "",
  recruiterPhone: "",
  notes: "",
});

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: ApplicationInput) => Promise<void>;
  initial?: Application;
};

export function ApplicationForm({ open, onOpenChange, onSubmit, initial }: Props) {
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: empty() });
  const editing = !!initial;

  // refill every time the dialog opens, either with the row being edited or blank
  useEffect(() => {
    if (!open) return;
    form.reset(
      initial
        ? {
            ...empty(),
            ...Object.fromEntries(Object.entries(initial).map(([k, v]) => [k, v ?? ""])),
            submissionDate: initial.submissionDate.slice(0, 10),
          }
        : empty(),
    );
  }, [open, initial, form]);

  async function submit(v: Values) {
    await onSubmit({
      ...v,
      lastContactDate: v.lastContactDate || null,
      recruiterName: v.recruiterName || null,
      recruiterEmail: v.recruiterEmail || null,
      recruiterPhone: v.recruiterPhone || null,
      notes: v.notes || null,
    } as ApplicationInput);
  }

  const submitting = form.formState.isSubmitting;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader className="gap-1 text-left">
          <DialogTitle className="heading-6">{editing ? `Edit ${initial.company}` : "Add application"}</DialogTitle>
          <DialogDescription className="body-6">
            {editing ? "Changes save to your list straight away." : "Company, role and date are enough to start."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(submit)} noValidate className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field form={form} name="company" label="Company" autoFocus />
              <Field form={form} name="position" label="Role" />
              <Field form={form} name="submissionDate" label="Applied on" type="date" />
              <FormField
                control={form.control}
                name="source"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="title-4">Found it on</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="rounded-xl">
                        {(Object.keys(SOURCE_LABELS) as ApplicationSource[]).map((s) => (
                          <SelectItem key={s} value={s}>
                            {SOURCE_LABELS[s]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="title-4">Stage</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="rounded-xl">
                        {STAGE_ORDER.map((s) => (
                          <SelectItem key={s} value={s}>
                            {STAGES[s].label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <Field form={form} name="lastContactDate" label="Last contact" type="date" optional />
            </div>

            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="title-3 mb-4">Recruiter</legend>
              <Field form={form} name="recruiterName" label="Name" optional autoComplete="off" />
              <Field form={form} name="recruiterEmail" label="Email" type="email" optional autoComplete="off" />
              <Field form={form} name="recruiterPhone" label="Phone" type="tel" optional autoComplete="off" />
            </fieldset>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="title-4">
                    Notes <span className="font-normal text-muted-foreground">(optional)</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="Salary range, who referred you, what they asked…" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? "Saving…" : editing ? "Save changes" : "Add application"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

type FieldProps = {
  form: ReturnType<typeof useForm<Values>>;
  name: keyof Values;
  label: string;
  type?: string;
  optional?: boolean;
  autoFocus?: boolean;
  autoComplete?: string;
};

function Field({ form, name, label, type = "text", optional, autoFocus, autoComplete }: FieldProps) {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="title-4">
            {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
          </FormLabel>
          <FormControl>
            <Input type={type} autoFocus={autoFocus} autoComplete={autoComplete} {...field} value={field.value ?? ""} />
          </FormControl>
          <FormMessage className="caption-2" />
        </FormItem>
      )}
    />
  );
}
